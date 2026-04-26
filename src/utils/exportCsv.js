export function exportToCSV(jobs) {
  if (!jobs || jobs.length === 0) return;

  const headers = ['Company', 'Role', 'Location', 'Salary', 'Status', 'Date Applied', 'Link', 'Notes'];
  
  const csvContent = [
    headers.join(','),
    ...jobs.map(job => {
      return [
        `"${job.company || ''}"`,
        `"${job.role || ''}"`,
        `"${job.location || ''}"`,
        `"${job.salary || ''}"`,
        `"${job.status || ''}"`,
        `"${job.appliedDate || ''}"`,
        `"${job.link || ''}"`,
        `"${(job.notes || '').replace(/"/g, '""')}"`
      ].join(',');
    })
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `job-applications-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
