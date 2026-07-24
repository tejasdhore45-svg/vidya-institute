import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'name', label: 'File Name', required: true },
  { name: 'url', label: 'URL', required: true },
  { name: 'type', label: 'Type (image/pdf)' },
];

export default function AdminMedia() {
  const { data, add, remove } = useAdmin();
  return <AdminCRUD title="Media Library" description="Manage uploaded images and documents" items={data.media || []} fields={fields} onAdd={(item) => add('media', item)} onDelete={(id) => remove('media', id)} />;
}
