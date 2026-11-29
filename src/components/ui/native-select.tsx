"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./select";

type Option = {
  value: string;
  label: string;
  disabled: boolean;
  group?: string;
};

function optionsFromChildren(
  children: React.ReactNode,
  group?: string
): Option[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (
      !React.isValidElement<
        React.ComponentProps<"option"> & { label?: string }
      >(child)
    )
      return [];
    if (child.type === "option" || child.type === NativeSelectOption) {
      const label = React.Children.toArray(child.props.children).join("");
      return [
        {
          value: String(child.props.value ?? label),
          label,
          disabled: Boolean(child.props.disabled),
          group,
        },
      ];
    }
    return optionsFromChildren(
      child.props.children,
      child.props.label ?? group
    );
  });
}

// Keep native submission and validation while all forms share the shadcn menu.
function NativeSelect({
  className,
  wrapLabel,
  children,
  onChange,
  value,
  defaultValue,
  ref,
  ...props
}: React.ComponentProps<"select"> & { wrapLabel?: string }) {
  const options = optionsFromChildren(children);
  const initial = String(defaultValue ?? options[0]?.value ?? "");
  const [current, setCurrent] = React.useState(initial);
  const [validationMessage, setValidationMessage] = React.useState("");
  const errorId = React.useId();
  const nativeRef = React.useRef<HTMLSelectElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => nativeRef.current!, []);
  React.useEffect(() => {
    const form = nativeRef.current?.form;
    const reset = () => {
      setCurrent(initial);
      setValidationMessage("");
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [initial]);
  const selected = String(value ?? current);
  const selectedOption = options.find((option) => option.value === selected);

  return (
    <div data-slot="native-select-wrapper" className="relative min-w-0">
      <select
        {...props}
        id={undefined}
        ref={nativeRef}
        value={value}
        defaultValue={defaultValue}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          setCurrent(event.target.value);
          setValidationMessage("");
          onChange?.(event);
        }}
        onInvalid={(event) => {
          event.preventDefault();
          props.onInvalid?.(event);
          setValidationMessage(event.currentTarget.validationMessage);
          triggerRef.current?.focus();
        }}
      >
        {children}
      </select>
      <Select
        value={JSON.stringify(selected)}
        disabled={props.disabled}
        onValueChange={(encoded) => {
          const select = nativeRef.current;
          if (!select) return;
          select.value = JSON.parse(encoded) as string;
          setCurrent(select.value);
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }}
      >
        <SelectTrigger
          ref={triggerRef}
          id={props.id}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={
            [props["aria-describedby"], validationMessage ? errorId : undefined]
              .filter(Boolean)
              .join(" ") || undefined
          }
          aria-invalid={validationMessage ? true : props["aria-invalid"]}
          aria-required={props.required}
          className={cn(
            "bg-background h-10 w-full rounded-lg px-3 text-base shadow-xs md:text-sm",
            className,
            wrapLabel && "h-auto min-h-6 text-left whitespace-normal"
          )}
        >
          <SelectValue>
            {wrapLabel ?? selectedOption?.label ?? selected}
          </SelectValue>
        </SelectTrigger>
        <SelectContent
          position="popper"
          align="start"
          className="border-border bg-popover z-[110] rounded-xl border p-1.5 shadow-lg"
        >
          {Array.from(new Set(options.map((option) => option.group))).map(
            (group) => (
              <SelectGroup key={group ?? "ungrouped"}>
                {group && <SelectLabel>{group}</SelectLabel>}
                {options
                  .filter((option) => option.group === group)
                  .map((option) => (
                    <SelectItem
                      key={option.value}
                      value={JSON.stringify(option.value)}
                      disabled={option.disabled}
                      className="focus:bg-accent data-[state=checked]:bg-accent rounded-lg px-2.5 py-2 pr-8 text-sm"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
              </SelectGroup>
            )
          )}
        </SelectContent>
      </Select>
      {validationMessage && (
        <p id={errorId} role="alert" className="text-destructive mt-1 text-sm">
          {validationMessage}
        </p>
      )}
    </div>
  );
}

function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />;
}

function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup };
