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
import styles from "./RadioGroupField.module.css";
import { useIsMobile } from "@/contexts/MobileContext";

type Option = {
  label: string;
  value: string;
};

type Props<TFieldValues extends FieldValues> = {
  label: string;
  requiredMark?: boolean;
  options: Option[];
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
  className?: string;
};

export default function RadioGroupField<TFieldValues extends FieldValues>(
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
    options,
    className,
  } = props;

  const isMobile = useIsMobile();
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
    <div className={classNames(styles.field, styles.fieldTop, className)}>
      <div className={styles.labelRow}>
        {isMobile && requiredMark ? (
          <span className={styles.requiredMark}>*</span>
        ) : null}
        <span>{label}</span>
        {!isMobile && requiredMark ? (
          <span className={styles.requiredMark}>*</span>
        ) : null}
      </div>

      <div className={styles.controlWrap}>
        <div
          className={styles.radioGroup}
          role="radiogroup"
          aria-invalid={Boolean(error?.message)}
          aria-describedby={error?.message ? errorId : undefined}
        >
          {options.map((opt) => {
            const radioId = `${id}-${opt.value}`;
            const checked = field.value === opt.value;
            return (
              <label key={opt.value} className={styles.radioItem} htmlFor={radioId}>
                <input
                  id={radioId}
                  className={styles.radio}
                  type="radio"
                  name={field.name}
                  value={opt.value}
                  checked={checked}
                  onChange={() => field.onChange(opt.value)}
                  onBlur={field.onBlur}
                  ref={field.ref}
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>

        <div id={errorId} className={styles.error} role="alert">
          {error?.message ?? ""}
        </div>
      </div>
    </div>
  );
}
