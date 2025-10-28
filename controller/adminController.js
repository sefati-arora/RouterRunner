const Joi = require("joi");
const Models = require("../models/index");
const helper = require("../helper/validation");

module.exports = {
  faq: async (req, res) => {
    try {
      const schema = Joi.object({
        question: Joi.string().required(),
        answer: Joi.string().required(),
      });
      const payload = await helper.validationJoi(schema, req.body);
      const user = await Models.faqModel.create({
        question: payload.question,
        answer: payload.answer,
      });
      return res.status(200).json({ message: "DATA ENTER", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  editfaq: async (req, res) => {
    try {
      const { id, question, answer } = req.body;
      const user = await Models.faqModel.findOne({ where: { id: id } });
      if (!user) {
        return res.status(404).json({ message: "USER NOT FOUND" });
      }
      await Models.faqModel.update(
        {
          question,
          answer,
        },
        {
          where: { id },
        }
      );
      return res.status(200).json({ message: "DATA EDITED!!!", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  clearfaq: async (req, res) => {
    try {
      const { id } = req.body;
      const user = await Models.faqModel.destroy({ where: { id: id } });
      return res.status(200).json({ message: "DATA CLEARED!" });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  task: async (req, res) => {
    try {
      const schema = Joi.object({
        title: Joi.string().required(),
      });
      const payload = await helper.validationJoi(schema, req.body);
      const user = await Models.taskModel.create({
        title: payload.title,
      });
      return res.status(200).json({ message: "DATA ENTER", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  editTask: async (req, res) => {
    try {
      const { id, title } = req.body;
      const user = await Models.taskModel.findOne({ where: { id: id } });
      if (!user) {
        return res.status(404).json({ message: "USER NOT FOUND!" });
      }
      await Models.taskModel.update(
        {
          title
        },
        { where: {id} }
      );
      return res.status(200).json({ message: "DATA EDITED SUCCESSFULLY!",user});
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  clearTask:async(req,res) =>
  {
    try
    {
      const{id}=req.body;
      const user=await Models.taskModel.destroy({where:{id:id}})
      return res.status(200).json({message:"DATA CLEAR",user})
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({message:"ERROR"})
    }
  }
};
