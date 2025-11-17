
// import { useUserContext } from "../../context/studentContextProv";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Separator } from "../../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import CreateParentForm from "../Forms/CreateParentForm";
import ParentList from "../data-table/ParentsList";
const ManageParents = () => {

//destructuring things we need from context .
// const {user} = useUserContext();
       
       return (<>
            <div className="relative overflow-x-hidden w-full max-w-[1500px] mx-auto border-gray-500">
      <div className="hidden md:block">
        <div className="">
          <div className="bg-background">
            <div className="grid">
              <div className="col-span-3 lg:col-span-4">
                <div className="h-full px-4 py-6 lg:px-8">
                  <Tabs defaultValue="parents_list" className="h-full space-y-6">
                    <div className="space-between flex items-center ">
                      <TabsList>
                        <TabsTrigger value="parents_list" className="relative">
                          Parents
                        </TabsTrigger>
                        <TabsTrigger value="add_parent">
                        Add new parent
                        </TabsTrigger>
                      </TabsList>
                    </div>
                    <TabsContent
                      value="parents_list"
                      className="border-none p-0 outline-none"
                    >
                      <div className="flex items-center justify-between">
                        <div className="space-y-1 w-full">
                          <h2 className="text-2xl font-semibold tracking-tight">
                            All parents
                          </h2>
                          {/* <AdminParentList/> */}
                          <div className=" p-2  max-w-full break-words ">
                            <ParentList/>
                            </div>
                        </div>
                      </div>
                      <Separator className="my-4"/>
                      <div className="relative">
                        <ScrollArea>
                          <div className="flex space-x-4 pb-4">
                          </div>
                          {/* <ScrollBar orientation="horizontal"/> */}
                        </ScrollArea>
                      </div>
                    </TabsContent>
                    <TabsContent
                      value="add_parent">
                      <div className="space-y-1 max-w-full break-words">
                       <CreateParentForm />
                      </div>
                      <Separator className="my-4"/>
                    </TabsContent>
                    
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

       </> )

}
export default ManageParents ;