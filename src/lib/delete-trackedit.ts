/**
 * SPDX-FileCopyrightText: 2026 <Lutz Brückner> <dev@kahuna.rocks>
 * SPDX-License-Identifier: GPL-3-0-or-later
 */

import { getUserName } from './lastfm-page.ts';
import { messageBackground } from './message-background.ts';
import postRequest from './post-request.ts';
import { openDatabase, ScrubblerDB } from '../services/database.ts';
import EditsFetcher from '../services/edits-fetcher.ts';
import { error } from '../services/logger.ts';
import Settings from '../services/settings.ts';
import { DeleteTrackEditFormValues, TrackEdit } from '../types/lastfm.ts';
import type { DeleteEditJob } from '../types/jobs.ts';

export async function deleteTrackedit(job: DeleteEditJob, db: ScrubblerDB) {
    const url = 'https://www.last.fm/settings/subscription/automatic-edits/tracks?page=1';
    const { csrfmiddlewaretoken, downloadErrorResponses } = await new Settings(db).get([
        'csrfmiddlewaretoken',
        'downloadErrorResponses',
    ]);
    const row = await db.edits.where('hash').equals(job.data.hash).first();
    if (!row) {
        error(`deleteTrackedit failed to find edit for hash: ${job.data.hash}`);
        return { job, success: false };
    }
    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('csrfmiddlewaretoken', csrfmiddlewaretoken);
    formData.append('artist_name', row['artist_name']);
    formData.append('artist_name_original', row['artist_name_original']);
    formData.append('track_name', row['track_name']);
    formData.append('track_name_original', row['track_name_original']);
    formData.append('album_name', row['album_name']);
    formData.append('album_name_original', row['album_name_original']);
    formData.append('album_artist_name', row['album_artist_name']);
    formData.append('album_artist_name_original', row['album_artist_name_original']);

    const response = await postRequest(url, formData);
    const hasError = new URL(response.url).searchParams.get('error') === 'delete';

    if (response.status === 200 && !hasError) {
        await deleteTrackeditData(row.hash, db);
        return { job, success: true };
    } else {
        error(`deleteTrackedit got bad response for jobId ${job.id}`, response);
        if (downloadErrorResponses) {
            sendDownloadMessage(response, job, row);
        }
        return { job, success: false };
    }
}

export async function externalDeleteTrackedit(data: DeleteTrackEditFormValues) {
    const userName = getUserName();
    const db = await openDatabase(userName);
    const hash = EditsFetcher.hash(data);
    await deleteTrackeditData(hash, db);
}

async function deleteTrackeditData(hash: string, db: ScrubblerDB) {
    await db
        .transaction('rw', db.edits, db.settings, async () => {
            await db.edits.delete(hash);
            await db.settings
                .where('name')
                .equals('editsCount')
                .modify((setting) => {
                    (setting.value as number) -= 1;
                });
        })
        .catch((err) => {
            throw Error('deleteAutomaticEdit', err);
        });
}

async function sendDownloadMessage(
    response: Response,
    job: DeleteEditJob,
    row: TrackEdit,
) {
    response = response.clone();
    const content = [
        JSON.stringify(row, null, 2),
        JSON.stringify(job, null, 2),
        response.url,
        JSON.stringify(Object.fromEntries(response.headers), null, 2),
        JSON.stringify(await response.text(), null, 2),
    ].join('\n\n');

    messageBackground({
        type: 'DOWNLOAD_FILE',
        filename: `delete-edits/${response.status}-${job.retries}-${job.data.hash}.txt`,
        bits: new Blob([content]),
        mimeType: 'text/plain',
    });
}
