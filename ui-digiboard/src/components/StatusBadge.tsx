export default function StatusBadge({ status }: { status: string }) {
    const getStatusClass = (status: string) => {
        const statusMap: { [key: string]: string } = {
            'Scheduled': 'status-scheduled',
            'Check-in': 'status-scheduled',
            'Boarding': 'status-boarding',
            'Gate Closed': 'status-delayed',
            'Departed': 'status-departed',
            'Delayed': 'status-delayed',
            'Cancelled': 'status-cancelled',
            'Landed': 'status-landed',
        };
        return statusMap[status] || 'status-scheduled';
    };

    return (
        <span className={`status-badge ${getStatusClass(status)}`}>
            {status}
        </span>
    );
}
