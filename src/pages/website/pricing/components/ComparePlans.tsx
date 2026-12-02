import { Check, Minus } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// `true` renders a check, `false` a dash, and a string renders as-is.
export type CompareValue = boolean | string;

export type CompareRow = {
  feature: string;
  values: CompareValue[];
};

export type CompareGroup = {
  title: string;
  rows: CompareRow[];
};

export type ComparePlan = {
  name: string;
  price: string;
  popular?: boolean;
};

type ComparePlansProps = {
  plans: ComparePlan[];
  groups: CompareGroup[];
  description?: string;
};

const CompareCell = ({ value }: { value: CompareValue }) => {
  if (value === true) {
    return (
      <span className="flex justify-center">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-Blue/10 text-Blue">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
          <span className="sr-only">Included</span>
        </span>
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="flex justify-center text-muted-foreground">
        <Minus className="h-4 w-4" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }

  return (
    <span className="block text-center text-sm font-medium whitespace-normal text-foreground">
      {value}
    </span>
  );
};

const ComparePlans = ({ plans, groups, description }: ComparePlansProps) => {
  return (
    <section aria-labelledby="compare-plans-title" className="mt-16 lg:mt-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="compare-plans-title"
          className="text-2xl font-bold tracking-tight text-Blue sm:text-3xl"
        >
          Compare <span className="text-Orange">plans</span>
        </h2>
        {description && (
          <p className="mt-3 text-base text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="mt-8 rounded-3xl border border-border bg-background p-2 shadow-sm sm:p-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <span className="block min-w-48 py-3 text-base">Features</span>
              </TableHead>
              {plans.map((plan) => (
                <TableHead key={plan.name}>
                  <span className="flex min-w-32 flex-col items-center gap-1 py-3 text-center">
                    {plan.popular && (
                      <span className="rounded-full bg-Orange px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Most popular
                      </span>
                    )}
                    <span className="text-base font-bold">{plan.name}</span>
                    <span className="text-xs font-medium text-muted-foreground">
                      TZS {plan.price}
                    </span>
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {groups.map((group) => (
              <CompareGroupRows
                key={group.title}
                group={group}
                columns={plans.length + 1}
              />
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};

const CompareGroupRows = ({
  group,
  columns,
}: {
  group: CompareGroup;
  columns: number;
}) => (
  <>
    <TableRow>
      <TableCell colSpan={columns}>
        <span className="block pt-4 pb-1 text-xs font-bold uppercase tracking-wider text-Orange">
          {group.title}
        </span>
      </TableCell>
    </TableRow>
    {group.rows.map((row) => (
      <TableRow key={row.feature}>
        <TableCell>
          <span className="block py-1.5 whitespace-normal text-muted-foreground">
            {row.feature}
          </span>
        </TableCell>
        {row.values.map((value, i) => (
          <TableCell key={i}>
            <CompareCell value={value} />
          </TableCell>
        ))}
      </TableRow>
    ))}
  </>
);

export default ComparePlans;
