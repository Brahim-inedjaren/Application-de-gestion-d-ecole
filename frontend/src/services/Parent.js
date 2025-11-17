import axiosClient from '../api/axios';

const ParentApi = {
    Create : async (data)=>{
      return await axiosClient.post('/admin/parents', data) 
    },
     all : async (params = {}) => {
    return await axiosClient.get('/admin/parents', { params });
  },
      Delete : async (id)=>{
      return await axiosClient.delete(`/admin/parents/${id}`);
    },

    


    
}

export default ParentApi ;