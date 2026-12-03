/* instancia de axios apuntando a dummyjson */
import axios from 'axios'

const dummyApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})

export default dummyApi
