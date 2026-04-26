const StatusBadge = ({ status }) => {
  const statusLower = (status || '').toLowerCase();
  
  let badgeClass = 'badge ';
  switch(statusLower) {
    case 'pending': badgeClass += 'badge-pending'; break;
    case 'accepted': badgeClass += 'badge-accepted'; break;
    case 'rejected': badgeClass += 'badge-rejected'; break;
    case 'completed': badgeClass += 'badge-completed'; break;
    default: badgeClass += 'bg-gray-200 text-gray-800'; 
  }

  return (
    <span className={badgeClass}>
      {status}
    </span>
  );
};

export default StatusBadge;
