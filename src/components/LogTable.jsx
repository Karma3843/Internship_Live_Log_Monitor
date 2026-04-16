import React from 'react';

const getLevelStyle = (level) => {
    switch (level) {
        case 'ERROR': return 'badge badge-error';
        case 'WARNING': return 'badge badge-warning';
        case 'INFO': return 'badge badge-info';
        default: return 'badge badge-info';
    }
};

export default function LogTable({ logs }) {
    return (
        <div className="table-container" style={{ border: '1px solid #ddd', borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
                <thead style={{ background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
                    <tr>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Timestamp</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Level</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Service</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Message</th>
                    </tr>
                </thead>
                <tbody>
                    {logs.length > 0 ? (
                        logs.map((log) => (
                            <tr key={log.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '12px', fontSize: '14px' }}>{log.timestamp}</td>
                                <td style={{ padding: '12px' }}>
                                    <span className={getLevelStyle(log.level)}>
                                        {log.level}
                                    </span>
                                </td>
                                <td style={{ padding: '12px', fontSize: '14px', fontWeight: '500' }}>{log.service}</td>
                                <td style={{ padding: '12px', fontSize: '14px' }}>{log.message}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                                No logs found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}