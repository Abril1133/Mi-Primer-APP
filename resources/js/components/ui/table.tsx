import React, { ReactNode } from "react";

// Props genéricas para los componentes de tabla
interface TableProps {
  children: ReactNode;
}

interface TableRowProps {
  children: ReactNode;
}

interface TableCellProps {
  children: ReactNode;
}

export const Table: React.FC<TableProps> = ({ children }) => {
  return (
    <table className="min-w-full border-collapse border border-gray-300">
      {children}
    </table>
  );
};

export const TableHead: React.FC<TableProps> = ({ children }) => {
  return <thead className="bg-gray-100">{children}</thead>;
};

export const TableBody: React.FC<TableProps> = ({ children }) => {
  return <tbody>{children}</tbody>;
};

export const TableRow: React.FC<TableRowProps> = ({ children }) => {
  return <tr className="border-b">{children}</tr>;
};

export const TableCell: React.FC<TableCellProps> = ({ children }) => {
  return <td className="border p-2">{children}</td>;
};
