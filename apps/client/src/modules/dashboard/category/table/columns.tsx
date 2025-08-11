import { RowActions_Category } from "@/modules/dashboard/category/table/row-actions";
import { CategoryDTO } from "@packages/dto";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<CategoryDTO>();

type ColumnProps = {
  onEdit: (category: CategoryDTO) => void;
  onDelete: (id: string) => void;
};

export const getCategoryColumns = ({
  onEdit,
  onDelete,
}: ColumnProps): ColumnDef<CategoryDTO, never>[] => {
  return [
    columnHelper.accessor("name", {
      header: () => <b>Name</b>,
      cell: (info) => <p className="font-medium">{info.getValue()}</p>,
    }),
    // columnHelper.accessor("id", {
    //   cell: (info) => <i>{info.getValue()}</i>,
    //   header: () => <b>Id</b>,
    // }),
    columnHelper.accessor("updatedAt", {
      cell: (info) => <i>{info.getValue()}</i>,
      header: () => <b>Updated At</b>,
    }),
    columnHelper.display({
      id: "actions",
      cell: (props) => {
        const category = props.row.original;
        return (
          <RowActions_Category
            row={category}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      },
    }),
  ];
};
