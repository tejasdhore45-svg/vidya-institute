import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'title', label: 'Notice Title', required: true },
  { name: 'date', label: 'Date', required: true },
  { name: 'content', label: 'Content', type: 'textarea', full: true, required: true },
];

export default function AdminNotices() {
  const { data, add, remove } = useAdmin();
  return <AdminCRUD title="Notices" description="Post important notices for students" items={data.notices || []} fields={fields} onAdd={(item) => add('notices', item)} onDelete={(id) => remove('notices', id)} />;
}
