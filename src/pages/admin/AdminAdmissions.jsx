import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'studentName', label: 'Student Name', required: true },
  { name: 'course', label: 'Course', required: true },
  { name: 'phone', label: 'Phone', required: true },
  { name: 'status', label: 'Status', required: true },
  { name: 'applicationId', label: 'Application ID' },
];

export default function AdminAdmissions() {
  const { data, add, remove } = useAdmin();
  return (
    <AdminCRUD
      title="Admissions"
      description="Manage student admission applications"
      items={data.admissions || []}
      fields={fields}
      onAdd={(item) => add('admissions', item)}
      onDelete={(id) => remove('admissions', id)}
      emptyMessage="No admissions yet. Submissions from the website appear here automatically."
    />
  );
}
