import { useState, useEffect } from 'react';
import { apiFetch } from '../lib/apiFetch';
import { useT } from '../lib/i18n';

interface SystemProps {
  sid: string;
}

type LogFilter = 'all' | 'sys' | 'net' | 'fon' | 'wlan' | 'usb';
const LOG_FILTERS: [LogFilter, string][] = [
  ['all', 'Alle'], ['sys', 'System'], ['net', 'Internet'], ['fon', 'Telefonie'], ['wlan', 'WLAN'], ['usb', 'USB'],
];

// Optionale Dashboard-Boxen ein-/ausblenden. Wird sofort gespeichert (serverseitig,
// gilt also für alle Browser und übersteht Add-on-Updates).
// Ein/Aus-Schalter im Stil der übrigen Einstellungen
function SettingToggle({ on, onClick, title }: { on: boolean; onClick: () => void; title: string }) {
  return (
    <button onClick={onClick} title={title} style={{
      width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
      background: on ? '#22c55e' : '#6b7280', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
    }}>
      <span style={{
        position: 'absolute', top: 3, left: on ? 23 : 3, width: 20, height: 20, borderRadius: '50%',
        background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
      }} />
    </button>
  );
}

function DashboardSettings({ sid, initial }: { sid: string; initial: { calls: boolean; smarthome: boolean } }) {
  const t = useT();
  const [state, setState] = useState(initial);
  useEffect(() => setState(initial), [initial.calls, initial.smarthome]);
  const toggle = async (key: 'calls' | 'smarthome') => {
    const next = { ...state, [key]: !state[key] };
    setState(next);
    try {
      await apiFetch('/api/fritz/dashboard-settings', {
        method: 'POST',
        headers: { 'X-Fritz-SID': sid, 'Content-Type': 'application/json' },
        body: JSON.stringify({ dashboard_calls: next.calls, dashboard_smarthome: next.smarthome }),
      });
    } catch { setState(state); }
  };
  const row = (key: 'calls' | 'smarthome', label: string, hint: string) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontWeight: 500, fontSize: 14 }}>{t(label)}</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t(hint)}</div>
      </div>
      <button onClick={() => toggle(key)} title={state[key] ? t('Deaktivieren') : t('Aktivieren')} style={{
        width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
        background: state[key] ? '#22c55e' : '#6b7280', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}>
        <span style={{ position: 'absolute', top: 3, left: state[key] ? 23 : 3, width: 20, height: 20, borderRadius: '50%', background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)' }} />
      </button>
    </div>
  );
  return (
    <div className="card" style={{ marginTop: 24 }}>
      <div className="card-header"><h3>{t('Dashboard')}</h3></div>
      <div className="card-body" style={{ paddingTop: 0 }}>
        {row('calls', 'Letzte Anrufe anzeigen', 'Box „CALLS.RECENT" mit den letzten Anrufen auf dem Dashboard')}
        {row('smarthome', 'SmartHome-Status anzeigen', 'Box „SMARTHOME.STATUS" mit den zuletzt aktiven Smart-Home-Geräten auf dem Dashboard')}
      </div>
    </div>
  );
}

// Ereignisprotokoll der FRITZ!Box (wie „System → Ereignisse" in der Box-Oberfläche)
// Datum der Box „10.06.26" → Zeitstempel (für „Nur letzter Monat")
const logTime = (date: string) => {
  const [d, m, y] = date.split('.').map(n => parseInt(n, 10));
  return d && m && Number.isFinite(y) ? new Date(2000 + (y % 100), m - 1, d).getTime() : NaN;
};
const LS_LOG_MONTH = 'fritzportal_log_month';

function DeviceLog({ sid }: { sid: string }) {
  const t = useT();
  const [filter, setFilter] = useState<LogFilter>('all');
  const [events, setEvents] = useState<{ date: string; time: string; msg: string; group?: string }[] | null>(null);
  const [loading, setLoading] = useState(false);
  // Die Box kann nur komplett löschen – ältere Einträge daher wahlweise nur ausblenden
  const [monthOnly, setMonthOnly] = useState(() => { try { return localStorage.getItem(LS_LOG_MONTH) === '1'; } catch { return false; } });
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  const load = () => {
    setLoading(true);
    apiFetch(`/api/fritz/device-log?filter=${filter}`, { headers: { 'X-Fritz-SID': sid } })
      .then(r => r.json())
      .then(d => setEvents(Array.isArray(d?.events) ? d.events : []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  };
  useEffect(load, [filter]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleMonth = () => {
    const v = !monthOnly;
    setMonthOnly(v);
    try { localStorage.setItem(LS_LOG_MONTH, v ? '1' : '0'); } catch {}
  };
  const clearLog = async () => {
    setClearing(true);
    setMsg(null);
    try {
      const d = await (await apiFetch('/api/fritz/device-log/clear', { method: 'POST', headers: { 'X-Fritz-SID': sid } })).json();
      setMsg(d.success ? { text: t('Protokoll geleert.'), ok: true } : { text: d.error || t('Löschen fehlgeschlagen'), ok: false });
      if (d.success) load();
    } catch {
      setMsg({ text: t('Verbindungsfehler.'), ok: false });
    } finally {
      setClearing(false);
      setConfirmClear(false);
    }
  };

  const cutoff = Date.now() - 31 * 86400000;
  const shown = events && monthOnly ? events.filter(e => !(logTime(e.date) < cutoff)) : events;
  const hidden = (events?.length || 0) - (shown?.length || 0);
  const smallBtn = { padding: '4px 10px', fontSize: 12, borderRadius: 6, cursor: 'pointer', border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-secondary)' } as const;

  return (
    <div className="card" style={{ marginTop: 24 }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: 8 }}>
        <h3>{t('Ereignisprotokoll')}</h3>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {LOG_FILTERS.map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)} style={{
              padding: '4px 10px', fontSize: 12, borderRadius: 6, cursor: 'pointer',
              border: `1px solid ${filter === id ? 'var(--accent)' : 'var(--border)'}`,
              background: filter === id ? 'var(--accent)' : 'var(--bg-primary)',
              color: filter === id ? '#fff' : 'var(--text-secondary)',
            }}>{t(label)}</button>
          ))}
        </div>
      </div>
      <div className="card-body" style={{ maxHeight: 420, overflowY: 'auto', padding: 0 }}>
        {loading && !events ? (
          <div style={{ padding: 24, textAlign: 'center' }}><div className="spinner" /></div>
        ) : !shown || shown.length === 0 ? (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13 }}>
            {t('Keine Ereignisse verfügbar')}
          </div>
        ) : (
          <table style={{ opacity: loading ? 0.5 : 1 }}>
            <tbody>
              {shown.map((e, i) => (
                <tr key={i}>
                  <td style={{ whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', width: 150, verticalAlign: 'top' }}>
                    {e.date} {e.time}
                  </td>
                  <td style={{ fontSize: 13 }}>{e.msg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '10px 16px', borderTop: '1px solid var(--border)', fontSize: 12 }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: 'var(--text-secondary)' }}
          title={t('Einträge älter als einen Monat ausblenden – die FRITZ!Box selbst kann nur das gesamte Protokoll löschen')}>
          <input type="checkbox" checked={monthOnly} onChange={toggleMonth} />
          {t('Nur letzter Monat')}
        </label>
        {monthOnly && hidden > 0 && <span style={{ color: 'var(--text-muted)' }}>{t('{n} ältere ausgeblendet', { n: hidden })}</span>}
        <span style={{ flex: 1 }} />
        {msg && <span style={{ color: msg.ok ? 'var(--success)' : 'var(--danger)' }}>{msg.text}</span>}
        {confirmClear ? (
          <>
            <span>{t('Alle Ereignisse auf der FRITZ!Box löschen?')}</span>
            <button style={{ ...smallBtn, borderColor: 'var(--danger)', color: 'var(--danger)' }} disabled={clearing} onClick={clearLog}>
              {clearing ? '…' : t('Ja, löschen')}
            </button>
            <button style={smallBtn} disabled={clearing} onClick={() => setConfirmClear(false)}>{t('Abbrechen')}</button>
          </>
        ) : (
          <button style={smallBtn} onClick={() => { setMsg(null); setConfirmClear(true); }}>{t('Protokoll leeren')}</button>
        )}
      </div>
    </div>
  );
}

export default function System({ sid }: SystemProps) {
  const t = useT();
  const [deviceInfo, setDeviceInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rebooting, setRebooting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [fritzHost, setFritzHost] = useState('fritz.box');

  // HA-Sensor-Einstellungen
  const [haSettings, setHaSettings] = useState<{
    ha_sensors: boolean;
    ha_sensors_interval: number;
    ha_sensors_traffic_interval: number;
    ha_phone_sensors: boolean;
    ha_available: boolean;
    mqtt_available: boolean;
    debug_logging: boolean;
    keep_session_alive: boolean;
    traffic_history_server: boolean;
    dashboard_calls?: boolean;
    dashboard_smarthome?: boolean;
    ha_push?: boolean;
    static_ip_scan?: 'auto' | 'fast' | 'gentle';
    box_slow?: boolean;
  } | null>(null);
  const [firmware, setFirmware] = useState<{ updateAvailable: boolean; newVersion?: string; infoUrl?: string; unavailable?: boolean } | null>(null);
  const [haSaving, setHaSaving] = useState(false);
  const [haMessage, setHaMessage] = useState('');
  const [haMessageOk, setHaMessageOk] = useState(true);
  const [haRemoving, setHaRemoving] = useState(false);
  const [haRemoveMsg, setHaRemoveMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const headers = { 'X-Fritz-SID': sid };

  useEffect(() => {
    loadInfo();
    // Firmware-Status der Box (UserInterface:1#GetInfo – die Box prüft selbst bei AVM)
    apiFetch('/api/fritz/firmware', { headers })
      .then(r => r.json())
      .then(d => setFirmware(d))
      .catch(() => {});
    // HA-Einstellungen laden
    apiFetch('/api/fritz/ha-settings', { headers })
      .then(r => r.json())
      .then(d => setHaSettings(d))
      .catch(() => {});
  }, []);

  const loadInfo = async () => {
    try {
      const res = await apiFetch('/api/fritz/device-info', { headers });
      const data = await res.json();
      setDeviceInfo(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Alle FRITZ!Portal-Einträge aus Home Assistant löschen (MQTT-Discovery + REST) – z. B. vor
  // dem Deinstallieren; schaltet zugleich „Daten an Home Assistant senden" aus
  const handleHaRemove = async () => {
    if (!window.confirm(t('Alle FRITZ!Portal-Geräte, -Sensoren und -Schalter aus Home Assistant entfernen? „Daten an Home Assistant senden" wird dabei ausgeschaltet. Automationen und Dashboards, die diese Entitäten nutzen, funktionieren danach nicht mehr.'))) return;
    setHaRemoving(true);
    setHaRemoveMsg(null);
    try {
      const res = await apiFetch('/api/fritz/ha-remove', { method: 'POST', headers });
      const d = await res.json();
      if (d.success && d.ok) {
        setHaRemoveMsg({ ok: true, text: t('Entfernt: {n} Entitäten aus MQTT, {r} REST-Sensoren. Das Add-on kann jetzt deinstalliert werden.').replace('{n}', String(d.entities)).replace('{r}', String(d.rest)) });
      } else if (d.success) {
        setHaRemoveMsg({ ok: false, text: t('Übertragung ausgeschaltet, aber die MQTT-Einträge konnten nicht gelesen werden. Bitte das Gerät „FRITZ!Portal" in Home Assistant unter Einstellungen → Geräte & Dienste → MQTT löschen.') });
      } else {
        setHaRemoveMsg({ ok: false, text: t('Fehler beim Entfernen.') + (d.error ? ` (${d.error})` : '') });
      }
      setHaSettings(s => s ? { ...s, ha_push: false, mqtt_available: false } : s);
    } catch {
      setHaRemoveMsg({ ok: false, text: t('Fehler beim Entfernen.') });
    } finally {
      setHaRemoving(false);
    }
  };

  const handleHaSave = async () => {
    if (!haSettings) return;
    setHaSaving(true);
    setHaMessage('');
    try {
      const res = await apiFetch('/api/fritz/ha-settings', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ha_sensors:                  haSettings.ha_sensors,
          ha_sensors_interval:         haSettings.ha_sensors_interval,
          ha_sensors_traffic_interval: haSettings.ha_sensors_traffic_interval,
          ha_phone_sensors:            haSettings.ha_phone_sensors,
          debug_logging:               haSettings.debug_logging,
          keep_session_alive:          haSettings.keep_session_alive,
          traffic_history_server:      haSettings.traffic_history_server,
          ha_push:                     haSettings.ha_push !== false,
          static_ip_scan:              haSettings.static_ip_scan || 'auto',
        }),
      });
      const data = await res.json();
      if (data.success) { setHaMessageOk(true);  setHaMessage(t('Einstellungen gespeichert.')); }
      else               { setHaMessageOk(false); setHaMessage(t('Fehler beim Speichern.')); }
    } catch {
      setHaMessageOk(false);
      setHaMessage(t('Verbindungsfehler.'));
    } finally {
      setHaSaving(false);
    }
  };

  const handleReboot = async () => {
    if (!confirm(t('Wirklich neu starten?'))) return;
    setRebooting(true);
    setMessage('');
    setError('');
    try {
      const res = await apiFetch('/api/fritz/reboot', { method: 'POST', headers });
      const data = await res.json();
      if (data.success) {
        setMessage(t('Neustart wurde ausgelöst. Die FritzBox startet jetzt neu...'));
      } else {
        setError(data.error || t('Neustart fehlgeschlagen'));
      }
    } catch (err) {
      setError(t('Verbindungsfehler'));
    } finally {
      setRebooting(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  const upTime = deviceInfo?.NewUpTime
    ? `${Math.floor(deviceInfo.NewUpTime / 86400)}d ${Math.floor((deviceInfo.NewUpTime % 86400) / 3600)}h ${Math.floor((deviceInfo.NewUpTime % 3600) / 60)}m`
    : '-';

  const fritzUrl = `http://${fritzHost}`;

  return (
    <div>
      <div className="page-header">
        <h2>{t('System')}</h2>
        <p>{t('FRITZ!Box Systeminformationen und Verwaltung')}</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {message && <div className="success-message">{message}</div>}

      <div className="card">
        <div className="card-header">
          <h3>{t('Systeminformationen')}</h3>
        </div>
        <div className="card-body">
          <table>
            <tbody>
              <tr>
                <td style={{ fontWeight: 500, width: 200, color: 'var(--text-secondary)' }}>{t('Modell')}</td>
                <td>{deviceInfo?.NewModelName || '-'}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{t('Hardware')}</td>
                <td>{deviceInfo?.NewHardwareVersion || '-'}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>FRITZ!Portal</td>
                <td>v{__APP_VERSION__}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{t('Seriennummer')}</td>
                <td style={{ fontFamily: 'monospace' }}>{deviceInfo?.NewSerialNumber || '-'}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{t('Laufzeit')}</td>
                <td>{upTime}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="action-grid">
        <div className="action-card">
          <div className="action-icon" style={{ background: 'rgba(239,68,68,0.1)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
          </div>
          <h4>{t('Neustart')}</h4>
          <p>{t('Starten Sie Ihre FritzBox neu. Die Verbindung wird währenddessen kurzzeitig unterbrochen.')}</p>
          <button className="btn btn-danger" onClick={handleReboot} disabled={rebooting}>
            {rebooting ? t('Startet neu...') : t('Jetzt neustarten')}
          </button>
        </div>

        <div className="action-card">
          <div className="action-icon" style={{ background: 'rgba(59,130,246,0.1)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </div>
          <h4>{t('Firmware Update')}</h4>
          {firmware && !firmware.unavailable ? (
            firmware.updateAvailable ? (
              <p style={{ color: 'var(--warning)' }}>
                {t('Neue FRITZ!OS-Version verfügbar: {v}').replace('{v}', firmware.newVersion || '?')}
                {firmware.infoUrl && (
                  <> – <a href={firmware.infoUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t('Versionshinweise')}</a></>
                )}
              </p>
            ) : (
              <p style={{ color: 'var(--success)' }}>{t('FRITZ!OS ist aktuell.')} {deviceInfo?.NewSoftwareVersion ? `(${deviceInfo.NewSoftwareVersion})` : ''}</p>
            )
          ) : (
            <p>{t('Prüfen Sie auf verfügbare Firmware-Updates für Ihre FritzBox.')}</p>
          )}
          <button className="btn btn-primary" onClick={() => window.open(fritzUrl, '_blank')}>
            {t('In FritzBox öffnen')}
          </button>
        </div>

        <div className="action-card">
          <div className="action-icon" style={{ background: 'rgba(34,197,94,0.1)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </div>
          <h4>{t('FritzBox Webinterface')}</h4>
          <p>{t('Öffnen Sie das originale FritzBox Webinterface für erweiterte Einstellungen.')}</p>
          <button className="btn btn-outline" onClick={() => window.open(fritzUrl, '_blank')}>
            {t('Öffnen')}
          </button>
        </div>
      </div>

      {haSettings && (
        <div className="card" style={{ marginTop: 24 }}>
          <div className="card-header">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
              </svg>
              {t('Home Assistant Sensoren')}
            </h3>
          </div>
          <div className="card-body">
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
              {t('FRITZ!Portal sendet Gerätewerte automatisch via MQTT Discovery an Home Assistant. Die Entitäten erscheinen unter sensor.fritzportal_* und können direkt auf dem HA-Dashboard verwendet werden. Falls kein MQTT-Broker vorhanden ist, kann der REST-API Fallback aktiviert werden.')}
            </p>

            {/* Hauptschalter: Übertragung an HA */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '0 0 14px', marginBottom: 14, borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Daten an Home Assistant senden')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Sensoren, Schalter und Events an Home Assistant übertragen. Ausgeschaltet findet keinerlei Übertragung statt – auch nicht per MQTT – und die FRITZ!Box wird dafür nicht im Hintergrund abgefragt. Sinnvoll, wenn du nur das Panel nutzt. Bereits angelegte Entitäten bleiben bestehen, werden aber nicht mehr aktualisiert.')}</div>
              </div>
              <SettingToggle on={haSettings.ha_push !== false}
                onClick={() => setHaSettings(s => s ? { ...s, ha_push: s.ha_push === false } : s)}
                title={haSettings.ha_push !== false ? t('Deaktivieren') : t('Aktivieren')} />
            </div>

            {/* Status-Anzeige */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              marginBottom: 20, padding: '10px 14px',
              borderRadius: 8, border: '1px solid var(--border)',
              background: !haSettings.ha_available || haSettings.ha_push === false ? 'rgba(107,114,128,0.06)' : (haSettings.ha_sensors || haSettings.mqtt_available) ? 'rgba(34,197,94,0.06)' : 'rgba(245,158,11,0.06)',
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: !haSettings.ha_available || haSettings.ha_push === false ? '#6b7280' : (haSettings.ha_sensors || haSettings.mqtt_available) ? '#22c55e' : '#f59e0b', flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {!haSettings.ha_available
                  ? t('Kein SUPERVISOR_TOKEN – Sensor-Push nur im HA Add-on verfügbar')
                  : haSettings.ha_push === false
                  ? t('Übertragung an Home Assistant ausgeschaltet')
                  : haSettings.ha_sensors
                  ? t('REST-API aktiv – Sensoren werden via HA REST-API an Home Assistant gesendet')
                  : haSettings.mqtt_available
                  ? t('MQTT Discovery aktiv – Sensoren werden via MQTT an Home Assistant gesendet')
                  : t('MQTT nicht erreichbar – REST-API Fallback aktivieren um Sensoren zu übertragen')}
              </span>
            </div>

            {/* REST-API Fallback ein/aus */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('REST-API Fallback')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Sensoren über HA REST-API senden wenn kein MQTT-Broker verfügbar ist')} {t('Betrifft nur diesen Übertragungsweg – die Übertragung per MQTT schaltest du oben mit „Daten an Home Assistant senden" ab.')}</div>
              </div>
              <button
                onClick={() => setHaSettings(s => s ? { ...s, ha_sensors: !s.ha_sensors } : s)}
                style={{
                  width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                  background: haSettings.ha_sensors ? '#22c55e' : '#6b7280',
                  position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}
                title={haSettings.ha_sensors ? t('Deaktivieren') : t('Aktivieren')}
              >
                <span style={{
                  position: 'absolute', top: 3,
                  left: haSettings.ha_sensors ? 23 : 3,
                  width: 20, height: 20, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }} />
              </button>
            </div>

            {/* Systemsensoren-Intervall */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Intervall: Systemsensoren')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('CPU, RAM, Temperatur, Geräte online, freie IPs, Download, Upload')}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <input
                  type="number" min={10} max={3600}
                  value={haSettings.ha_sensors_interval}
                  onChange={e => setHaSettings(s => s ? { ...s, ha_sensors_interval: parseInt(e.target.value) || 60 } : s)}
                  style={{ width: 72, padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontSize: 14, textAlign: 'right' }}
                />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t('Sek.')}</span>
              </div>
            </div>

            {/* Traffic-Intervall */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 0' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Intervall: Traffic-Sensoren')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Heute, Gestern, Aktuelle Woche, Aktueller Monat, Vormonat (Download & Upload)')}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <input
                  type="number" min={30} max={3600}
                  value={haSettings.ha_sensors_traffic_interval}
                  onChange={e => setHaSettings(s => s ? { ...s, ha_sensors_traffic_interval: parseInt(e.target.value) || 300 } : s)}
                  style={{ width: 72, padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontSize: 14, textAlign: 'right' }}
                />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t('Sek.')}</span>
              </div>
            </div>

            {/* Telefonie-Sensoren */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Telefonie-Sensoren')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Letzter Anruf sowie letzter eingehender, verpasster, ausgehender und abgewiesener Anruf an Home Assistant übertragen – je mit Name, Nummer und Zeit auch als eigene Sensoren. Nur sinnvoll, wenn Telefonie über die FRITZ!Box genutzt wird.')}</div>
              </div>
              <button
                onClick={() => setHaSettings(s => s ? { ...s, ha_phone_sensors: !s.ha_phone_sensors } : s)}
                style={{
                  width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                  background: haSettings.ha_phone_sensors ? '#22c55e' : '#6b7280',
                  position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}
                title={haSettings.ha_phone_sensors ? t('Deaktivieren') : t('Aktivieren')}
              >
                <span style={{
                  position: 'absolute', top: 3,
                  left: haSettings.ha_phone_sensors ? 23 : 3,
                  width: 20, height: 20, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }} />
              </button>
            </div>

            {/* Sitzung dauerhaft halten */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Sitzung dauerhaft aktiv halten')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Verbindung zur FRITZ!Box beim Add-on-Start automatisch aufbauen und permanent offen halten – nur dann werden HA-Sensoren auch dann aktualisiert, wenn das Portal nicht im Browser geöffnet ist.')}</div>
              </div>
              <button
                onClick={() => setHaSettings(s => s ? { ...s, keep_session_alive: !s.keep_session_alive } : s)}
                style={{
                  width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                  background: haSettings.keep_session_alive ? '#22c55e' : '#6b7280',
                  position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}
                title={haSettings.keep_session_alive ? t('Deaktivieren') : t('Aktivieren')}
              >
                <span style={{
                  position: 'absolute', top: 3,
                  left: haSettings.keep_session_alive ? 23 : 3,
                  width: 20, height: 20, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }} />
              </button>
            </div>

            {/* Traffic-Verlauf serverseitig durchgehend sammeln */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Traffic-Verlauf serverseitig sammeln')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Der Server sammelt den Download-/Upload-Verlauf der letzten 30 min durchgehend – auch wenn das Portal nicht geöffnet ist. Das Dashboard-Chart ist beim Zurückkehren sofort lückenlos gefüllt. Kostet etwas mehr FRITZ!Box-Last. (Ohne diese Option wird der Verlauf nur im Browser gespeichert und kann nach längerer Abwesenheit kurz veraltet sein.)')}</div>
              </div>
              <button
                onClick={() => setHaSettings(s => s ? { ...s, traffic_history_server: !s.traffic_history_server } : s)}
                style={{
                  width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                  background: haSettings.traffic_history_server ? '#22c55e' : '#6b7280',
                  position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}
                title={haSettings.traffic_history_server ? t('Deaktivieren') : t('Aktivieren')}
              >
                <span style={{
                  position: 'absolute', top: 3,
                  left: haSettings.traffic_history_server ? 23 : 3,
                  width: 20, height: 20, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }} />
              </button>
            </div>

            {/* Tempo des Feste-IP-Abgleichs */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Feste IP-Adressen abgleichen')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('FRITZ!Portal fragt im Hintergrund bei jedem Gerät einzeln nach, ob ihm seine IPv4 fest zugewiesen ist. Schnell: Die Liste ist nach wenigen Minuten vollständig, die FRITZ!Box ist dabei kurz stark beschäftigt. Schonend: nur wenige Geräte alle 5 Minuten – bei vielen Geräten dauert es einige Stunden, die FRITZ!Box bleibt aber flüssig bedienbar. Automatisch: schnell, solange die FRITZ!Box zügig antwortet, sonst schonend.')}</div>
                {haSettings.box_slow && (
                  <div style={{ fontSize: 12, color: '#f59e0b', marginTop: 6 }}>{t('Die FRITZ!Box antwortet gerade langsam – FRITZ!Portal fragt sie deshalb schonend ab.')}</div>
                )}
              </div>
              <select value={haSettings.static_ip_scan || 'auto'}
                onChange={e => setHaSettings(s => s ? { ...s, static_ip_scan: e.target.value as 'auto' | 'fast' | 'gentle' } : s)}
                style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, flexShrink: 0 }}>
                <option value="auto">{t('Automatisch')}</option>
                <option value="fast">{t('Schnell')}</option>
                <option value="gentle">{t('Schonend')}</option>
              </select>
            </div>

            {/* Debug-Logging */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Debug-Logging')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{t('Alle API-Anfragen (data.lua, SOAP) im Add-on-Protokoll ausgeben – hilfreich zur Fehlerdiagnose')}</div>
              </div>
              <button
                onClick={() => setHaSettings(s => s ? { ...s, debug_logging: !s.debug_logging } : s)}
                style={{
                  width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
                  background: haSettings.debug_logging ? '#f59e0b' : '#6b7280',
                  position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}
                title={haSettings.debug_logging ? t('Deaktivieren') : t('Aktivieren')}
              >
                <span style={{
                  position: 'absolute', top: 3,
                  left: haSettings.debug_logging ? 23 : 3,
                  width: 20, height: 20, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                }} />
              </button>
            </div>

            {/* Speichern */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <button className="btn btn-primary" onClick={handleHaSave} disabled={haSaving}>
                {haSaving ? t('Speichern...') : t('Einstellungen speichern')}
              </button>
              {haMessage && (
                <span style={{ fontSize: 13, color: haMessageOk ? '#22c55e' : '#ef4444' }}>{haMessage}</span>
              )}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 10, opacity: 0.7 }}>
              {t('Änderungen werden sofort wirksam (kein Neustart nötig).')}
            </div>

            {/* Aus Home Assistant entfernen (z. B. vor dem Deinstallieren) */}
            {haSettings.ha_available && (
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t('Aus Home Assistant entfernen')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '3px 0 12px' }}>{t('Löscht alle Geräte, Sensoren und Schalter von FRITZ!Portal aus Home Assistant und schaltet die Übertragung aus. Vor dem Deinstallieren ausführen – sonst bleiben die MQTT-Einträge auf dem Broker und Home Assistant legt das Gerät nach jedem Neustart wieder an. Einschalten von „Daten an Home Assistant senden" legt alles neu an.')}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <button className="btn btn-danger" onClick={handleHaRemove} disabled={haRemoving}>
                    {haRemoving ? t('Wird entfernt...') : t('Aus Home Assistant entfernen')}
                  </button>
                  {haRemoveMsg && <span style={{ fontSize: 13, color: haRemoveMsg.ok ? '#22c55e' : '#ef4444' }}>{haRemoveMsg.text}</span>}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {haSettings?.ha_available && (
        <div className="card" style={{ marginTop: 24 }}>
          <div className="card-header"><h3>{t('Dashboard-Card')}</h3></div>
          <div className="card-body">
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 12, lineHeight: 1.6 }}>
              {t('FRITZ!Portal bringt eine eigene Karte für deine Home-Assistant-Dashboards mit (System, Internet, Traffic, Geräte, Mesh, WLAN, Anrufe). Sie wird beim Start automatisch installiert – einfach im Dashboard „Karte hinzufügen" → „FRITZ!Portal" wählen oder per YAML:')}
            </p>
            <pre style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', padding: '10px 14px', fontSize: 12, margin: 0, overflowX: 'auto' }}>
{`type: custom:fritz-portal-card
sections: [system, wan, traffic, hosts, mesh, wlan, phone]
hosts_limit: 8`}
            </pre>
          </div>
        </div>
      )}

      <DashboardSettings sid={sid} initial={{ calls: haSettings?.dashboard_calls !== false, smarthome: haSettings?.dashboard_smarthome !== false }} />

      <DeviceLog sid={sid} />
    </div>
  );
}
