import  type { Request, Response } from "express";
import { Brand } from "../models/index.ts";
import pool from "../conf/dbConnection.ts";


export class BrandController {

     public async getBrandById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const brand = await Brand.findByPk(id);
      if (!brand) {
        return res.status(404).json({ message: "brand not found" });
      }
      res.status(200).json(brand);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
  

   async createBrand(req: Request, res: Response) {
      const { name, description } = req.body;
      const query = `
              insert into brands (name, description)
              values (?, ?)
          `;
          if(!name || !description){
          res.status(400).json({ message: "please fill out name and description"});
          }
      await pool.execute(query, [name, description]);
      res.status(201).json({ message: "brand created" });
    }

}