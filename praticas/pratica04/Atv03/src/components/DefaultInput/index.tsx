import styles from './styles.module.css';
import type { ComponentProps } from 'react';

type DefaultInputProps = {
  id: string;
  labelText: string;
} & ComponentProps<'input'>;

export function DefaultInput({
  id,
  type = 'text',
  labelText,
  ...rest
}: DefaultInputProps) {
  return (
    <>
      <label htmlFor={id}>{labelText}</label>
      <input
        className={styles.input}
        id={id}
        type={type}
        {...rest}
      />
    </>
  );
}