import axios from "axios";

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: '6e115acaab964a9d8b66e86bce1e172b'
    }
})