
import { Trash2Icon } from 'lucide-react';
import { useEffect, useState } from "react";
import ParentApi from "../../services/Parent";
import { DataTable } from "./DataTable";

// import { MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "../../ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { DataTableColumnHeader } from "./DataTableColumnHeader";

import { toast } from "sonner";


const ParentsList = () => {
  const [parentData, setParentData] = useState([]);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchParents = async (pageNumber = 1) => {
    try {
      setLoading(true);
      const res = await ParentApi.all({ page: pageNumber });
      // Laravel returns { data: [...], meta: {...}, links: {...} }
      setParentData(res.data.data);
      setMeta(res.data.meta || {});
    } catch (error) {
      console.error("Error fetching parent data:", error);
    } finally { 
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParents(page);
  }, [page]);

  const lastPage = meta?.last_page || 1;
  const pages = Array.from({ length: lastPage }, (_, i) => i + 1); // i is the current index (0, 1, 2, ...). i + 1 makes it start at 1 instead of 0.

//columns
 const columns = [
  { accessorKey: "id", 
    header: "ID" },
 
    { accessorKey: "firstname", 
    header: ({ column }) =>  (
      <DataTableColumnHeader column={column} title="First name" />
    ),
  },
  
    { accessorKey: "lastname", 
     header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last name" />
    ), },
  
    { accessorKey: "date_of_birth", 
    header: "Date of Birth" },
 
    { accessorKey: "gender", 
    header: "Gender",
    cell: ({ row }) => {
      const value = row.getValue("gender")
      const gender = value === "m" ? "Male" : "Female"
 
      return <>{gender}</>
    }, },
  
    { accessorKey: "blood_type", 
    header: ({ column }) => <DataTableColumnHeader column={column} title="Blood Type" />,
    cell: ({ row }) => {
      const value = row.getValue("blood_type")
      return <>{value}</>
    }},
    
    { accessorKey: "address", 
    header: ({ column }) => <DataTableColumnHeader column={column} title="Address" />,

  },

    { accessorKey: "phone", 
    header: "Phone number ",
  cell: ({ row }) => {
      const phone = parseFloat(row.getValue("phone"))
      
 
      return < >+33-{phone}</> 
    },
  },
  { accessorKey: "email", 
     header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />
  },
  
    { accessorKey: "updated_at", 
    header: "Updated At",
  cell: ({ row }) => {
      const date = row.getValue("updated_at")
      const formatted = new Date(date).toLocaleString();

      return <>{formatted}</>;
    },
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const { id,firstname,lastname } = row.original;
      // console.log(id);

      return (
        // <DropdownMenu>
        //   <DropdownMenuTrigger asChild>
        //     <Button variant="ghost" className="h-8 w-8 p-0">
        //       <span className="sr-only">Open menu</span>
        //       <MoreHorizontal className="h-4 w-4" />
        //     </Button>
        //   </DropdownMenuTrigger>
        //   <DropdownMenuContent align="end">
        //     <DropdownMenuLabel>Actions</DropdownMenuLabel>
        //     <DropdownMenuItem
        //       onClick={() => navigator.clipboard.writeText(payment.id)}
        //     >
        //       Copy payment ID
        //     </DropdownMenuItem>
        //     <DropdownMenuSeparator />
        //     <DropdownMenuItem>View customer</DropdownMenuItem>
        //     <DropdownMenuItem>View payment details</DropdownMenuItem>
        //   </DropdownMenuContent>
        // </DropdownMenu>
        <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size={"sm"} variant={'destructive'}> Delete </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure to delete?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={async () => { 
            const deletingLoader = toast.loading('Deleting in progress...');
           const {status} = await ParentApi.Delete(id);
           toast.dismiss(deletingLoader);
           if (status === 200){
           setParentData(parentData.filter((parent) => parent.id != id));
           toast.success('parent deleted',{
             description: <span className="text-black dark:text-white"> ` Parent {firstname} - {lastname} deleted successfully `</span> ,
             
             icon: <Trash2Icon />,
           });
           }
           
             }}
          >Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
        
      )
    },
  },


];
  

  return (
    <div>
      
      
      <DataTable columns={columns} data={parentData} loading={loading} />

      <div className="flex gap-2 items-center mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1 || loading}
          className="px-3 py-1 border rounded"
        >
          Prev
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            disabled={p === page || loading}
            className={`px-3 py-1 border rounded ${p === page ? "font-bold bg-gray-200" : ""}`}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
          disabled={page === lastPage || loading}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>

        <div className="ml-4 text-sm">
          Page {meta?.current_page ?? page} of {meta?.last_page ?? 1}
        </div>
      </div>
    </div>
  );
};

export default ParentsList;

























// import { useEffect, useState } from "react";
// import ParentApi from "../../../services/Parent";
// import { DataTable } from "../DataTable";
// import { columns } from "../Parents/ParentsListColumns";
// const ParentsList = () => {
  
// const [ParentData, setParentData] = useState([]);
//   const [meta, setMeta] = useState({});
//    const [page, setPage] = useState(1);

//   useEffect(() => {
//     ParentApi.all()
//       .then(({ data }) => {
//         setParentData(data.data);
//         console.log(data.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching parent data:", error);
//       });
//   }, []);


//   return (
//     <div>
//       <DataTable columns={columns} data={ParentData} />
//     </div>
//   );
// };

// export default ParentsList;