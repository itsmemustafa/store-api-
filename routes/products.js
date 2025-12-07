
import { Router } from "express";
import {getAllProductsStatic,getAllProducts} from '../controlles/product.js'

const router=Router();


router.route('/').get(getAllProducts)
router.route('/static').get(getAllProductsStatic)



export default router;