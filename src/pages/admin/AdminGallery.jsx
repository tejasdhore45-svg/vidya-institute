import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'image', label: 'Image URL', required: true },
  { name: 'description', label: 'Description', type: 'textarea', full: true },
];

export default function AdminGallery() {
  const { data, add, remove } = useAdmin();
  return <AdminCRUD title="Gallery" description="Manage campus gallery images" items={data.gallery || []} fields={fields} onAdd={(item) => add('gallery', item)} onDelete={(id) => remove('gallery', id)} />;
}
