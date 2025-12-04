import { Resource } from 'kolibri/apiResource';
import urls from 'kolibri/urls';

/**
 * Enqueue or schedule a backup for a facility.
 * @param {string} facilityId
 * @param {number} interval - required, seconds between backups
 * @param {string} [day] - optional day (e.g., "monday") for weekly schedules
 * @param {string} [time] - optional time-of-day (e.g., "14:30")
 * @returns {Promise<{job_id: string, interval: number, day: string|null, time: string|null}>}
 */
function createBackupSchedule(facilityId, interval, day = null, time = null) {
  const url = urls['kolibri:core:create_backup_schedule']();
  const payload = { facility: facilityId, interval };
  if (day !== null) payload.day = day;
  if (time !== null) payload.time = time;
  return this.client({ url, method: 'post', data: payload }).then(response => response.data);
}

/**
 * Trigger an immediate one-off backup for a facility.
 * @param {string} facilityId
 * @returns {Promise<{job_id: string}>}
 */
function runBackup(facilityId) {
  const url = urls['kolibri:core:run_backup']();
  return this.client({ url, method: 'post', data: { facility: facilityId } }).then(
    response => response.data,
  );
}

export default new Resource({
  name: 'backup',
  createBackupSchedule,
  runBackup,
});
