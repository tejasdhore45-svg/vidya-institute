import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'date', label: 'Date', required: true },
  { name: 'category', label: 'Category', required: true },
  { name: 'excerpt', label: 'Excerpt', type: 'textarea', full: true },
];

export default function AdminNews() {
  const { data, add, remove } = useAdmin();
  return <AdminCRUD title="News" description="Publish news and announcements" items={data.news || []} fields={fields} onAdd={(item) => add('news', item)} onDelete={(id) => remove('news', id)} />;
}
