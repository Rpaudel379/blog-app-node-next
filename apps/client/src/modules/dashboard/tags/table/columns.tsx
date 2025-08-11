import { TagDTO } from "@packages/dto";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { RowActions_Tag } from "./row-actions";

const columnHelper = createColumnHelper<TagDTO>();

type ColumnProps = {
  onEdit: (category: TagDTO) => void;
  onDelete: (id: string) => void;
};

export const getTagColumns = ({
  onEdit,
  onDelete,
}: ColumnProps): ColumnDef<TagDTO, never>[] => {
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
        const tag = props.row.original;
        return <RowActions_Tag row={tag} onEdit={onEdit} onDelete={onDelete} />;
      },
    }),
  ];
};
