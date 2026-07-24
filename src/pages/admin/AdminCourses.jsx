import { useAdmin } from '../../context/AdminContext';
import AdminCRUD from '../../components/admin/AdminCRUD';

const fields = [
  { name: 'name', label: 'Course Name', required: true },
  { name: 'category', label: 'Category', required: true },
  { name: 'duration', label: 'Duration', required: true },
  { name: 'fee', label: 'Fee', required: true },
  { name: 'eligibility', label: 'Eligibility', full: true },
];

export default function AdminCourses() {
  const { data, add, remove } = useAdmin();
  return (
    <AdminCRUD
      title="Courses"
      description="Add or manage academic programs"
      items={data.courses || []}
      fields={fields}
      onAdd={(item) => add('courses', item)}
      onDelete={(id) => remove('courses', id)}
    />
  );
}
