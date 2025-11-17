
import { useUserContext } from "../../context/studentContextProv";
const TeacherDashboard = () => {

//destructuring things we need from context .
const {user} = useUserContext();
       
       return (<>
         {/* {JSON.stringify(user)} */}
       <div className="relative  shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr>
        <th scope="col" className="px-6 py-3">
         id
        </th>
        <th scope="col" className="px-6 py-3">
          Name
        </th>
        <th scope="col" className="px-6 py-3">
          Email
        </th>
        <th scope="col" className="px-6 py-3">
          Date
        </th>
      </tr>
    </thead>
    <tbody>
      <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
        <td className="px-6 py-4">{user.id}</td>
        <td className="px-6 py-4">{user.firstname}-{user.lastname}</td>
        <td className="px-6 py-4">{user.email}</td>
        <td className="px-6 py-4">{user.created_at}</td>
      </tr>
      <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
        <td className="px-6 py-4">002</td>
        <td className="px-6 py-4">Jane Smith</td>
        <td className="px-6 py-4">jane@example.com</td>
        <td className="px-6 py-4">2025-07-20</td>
      </tr>
      {/* Add more rows as needed */}
    </tbody>
  </table>
</div>
       </> )

}
export default TeacherDashboard