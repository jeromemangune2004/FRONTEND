import axios from "axios";

export default axios.create({
  // Ituro sa local backend mo na tumatakbo sa port 10000
  baseURL: "http://localhost:10000" 
});