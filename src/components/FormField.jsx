import { TextField } from '@mui/material';

function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input'
}) {
  return (
    <TextField
      id={`order-${name}`}
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || ' '}
      multiline={as === 'textarea'}
      minRows={as === 'textarea' ? 4 : undefined}
      fullWidth
    />
  );
}

export default FormField;
