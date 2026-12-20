import type { ReactNode } from "react";

/**
 * Puts values into a dictionary line's {placeholders}, each isolated
 * left-to-right, so a price such as "$24.99" keeps its order inside an
 * Arabic sentence.
 * يضع القيم مكان {…} في الجملة، كل قيمة معزولة باتجاهها كي لا ينقلب السعر داخل النص العربي.
 */
export const fillValues = (text: string, values: Record<string, ReactNode>): ReactNode[] =>
  text.split(/(\{\w+\})/).map((part, i) => {
    const key = /^\{(\w+)\}$/.exec(part)?.[1];
    return key !== undefined && key in values ? (
      <bdi key={i} dir="ltr">
        {values[key]}
      </bdi>
    ) : (
      part
    );
  });
