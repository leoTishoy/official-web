"use client";

import { useId } from "react";
import {
  FieldPath,
  FieldValues,
  RegisterOptions,
  useController,
  UseControllerProps,
} from "react-hook-form";
import classNames from "classnames";
import styles from "./TextareaField.module.css";

type Props<TFieldValues extends FieldValues> = {
  label: string;
  requiredMark?: boolean;
  placeholder?: string;
  rows?: number;
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
  className?: string;
};

export default function TextareaField<TFieldValues extends FieldValues>(
  props: Props<TFieldValues> & UseControllerProps<TFieldValues>
) {
  const {
    name,
    control,
    defaultValue,
    shouldUnregister,
    rules,
    label,
    requiredMark,
    placeholder,
    rows,
    className,
  } = props;

  const id = useId();
  const {
    field,
    fieldState: { error },
  } = useController<TFieldValues>({
    name,
    control,
    defaultValue,
    shouldUnregister,
    rules,
  });

  const errorId = `${id}-error`;

  return (
    <div className={classNames(styles.field, className)}>
      <label className={styles.labelRow} htmlFor={id}>
        <span>{label}</span>
        {requiredMark ? <span className={styles.requiredMark}>*</span> : null}
      </label>

      <div className={styles.controlWrap}>
        <textarea
          id={id}
          className={classNames(styles.control, styles.textarea, {
            [styles.controlInvalid]: Boolean(error?.message),
          })}
          placeholder={placeholder}
          rows={rows}
          aria-invalid={Boolean(error?.message)}
          aria-describedby={error?.message ? errorId : undefined}
          {...field}
        />

        <div id={errorId} className={styles.error} role="alert">
          {error?.message ?? ""}
        </div>
      </div>
    </div>
  );
}
