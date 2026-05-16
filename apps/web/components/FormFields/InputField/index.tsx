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
import styles from "./InputField.module.css";
import { useIsMobile } from "@/contexts/MobileContext";

type Props<TFieldValues extends FieldValues> = {
  label: string;
  requiredMark?: boolean;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
  className?: string;
  align?: "left" | "right";
};

export default function InputField<TFieldValues extends FieldValues>(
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
    type = "text",
    align = "left",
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
  const computedPlaceholder = isMobile ? placeholder ?? label : placeholder;

  return (
    <div
      className={classNames(styles.field, className, {
        [styles.fieldAlignRight]: align === "right",
      })}
    >
      {!isMobile ? (
        <label className={styles.labelRow} htmlFor={id}>
          <span>{label}</span>
          {requiredMark ? (
            <span className={styles.requiredMark}>*</span>
          ) : null}
        </label>
      ) : null}

      <div className={classNames(styles.controlWrap)}>
        <div className={classNames(
          styles.controlWrapInner, {
          [styles.controlWrapMobile]: isMobile && Boolean(error?.message),
        })}>
          {isMobile && requiredMark ? (
            <span className={classNames(styles.requiredMark, styles.requiredMarkInline)}>
              *
            </span>
          ) : null}

          <input
            id={id}
            className={classNames(styles.control, {
              [styles.controlInvalid]: !isMobile && Boolean(error?.message),
              [styles.controlMobile]: isMobile,
            })}
            type={type}
            placeholder={computedPlaceholder}
            aria-invalid={Boolean(error?.message)}
            aria-describedby={error?.message ? errorId : undefined}
            {...field}
          />
        </div>

        <div id={errorId} className={styles.error} role="alert">
          {error?.message ?? ""}
        </div>
      </div>
    </div>
  );
}
