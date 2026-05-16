import express from 'express'
import { addFood, listFood, removefood } from '../controllers/food.controller.js'
import multer from "multer"


const foodRouter = express.Router()

// image storage
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()} ${file.originalname}`)
    }
})

// multer middleware
const upload = multer({ storage: storage })


// food Routes
foodRouter.post("/add", upload.single("image"), addFood)
foodRouter.get("/list", listFood)
foodRouter.post("/remove", removefood)


export default foodRouter