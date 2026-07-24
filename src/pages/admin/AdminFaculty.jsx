import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'name', label: 'Name', required: true },
  { name: 'designation', label: 'Designation', required: true },
  { name: 'department', label: 'Department', required: true },
  { name: 'qualification', label: 'Qualification', full: true },
];

export default function AdminFaculty() {
  const { data, add, remove } = useAdmin();
  return (
    <AdminCRUD
      title="Faculty"
      description="Manage faculty profiles"
      items={data.faculty || []}
      fields={fields}
      onAdd={(item) => add('faculty', item)}
      onDelete={(id) => remove('faculty', id)}
    />
  );
}
