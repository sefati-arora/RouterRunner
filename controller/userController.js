require("dotenv").config();
const Models = require("../models/index");
const express = require("express");
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const helper = require("../helper/validation");
const commonHelper = require("../helper/commonHelper");
const argon2 = require("argon2");
const { Op } = require('sequelize');
const otpManager = require("node-twillo-otp-manager")(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN,
  process.env.TWILIO_SERVICE_SID
);

module.exports = {
  sidIdGenerateTwilio: async (req, res) => {
    try {
      const serviceSid = await otpManager.createServiceSID("Test", "4");
      console.log("Service SID created:", serviceSid);
      return serviceSid;
    } catch (error) {
      console.error("Error generating Service SID:", error);
      throw new Error("Failed to generate Service SID");
    }
  },
  logIn: async (req, res) => {
    try {
      const schema = Joi.object({
        email: Joi.string()
          .email({ tlds: { allow: ["com", "net", "org", "in", "us"] } })
          .required()
          .label("Email"),
        password: Joi.string().required(),
      });

      const payload = await helper.validationJoi(schema, req.body);
      const { email, password } = payload;
      const userExist = await Models.userModel.findOne({
        where: { email: email },
      });
      if (!userExist) {
        return res.status(404).json({ message: "User not found!" });
      }
      const otp = Math.floor(1000 + Math.random() * 9000);
      const hashpassword = await argon2.hash(password);
      if (!hashpassword) {
        return res.status(404).json({ message: "INVALID PASSWORD!" });
      }

      const response = await Models.userModel.create({
        email,
        password: hashpassword,
        otp,
        otpVerified: 0,
      });

      try {
        await commonHelper.otpSendLinkHTML(req, email, otp);
        console.log(`OTP sent (${email}): ${otp}`);
      } catch (error) {
        await Models.userModel.destroy({ where: { id: response.id } });
        return res.status(400).json({ message: "Failed to send OTP" });
      }

      const token = jwt.sign({ id: response.id }, process.env.SECRET_KEY);
      return res.status(200).json({ message: "OTP sent successfully", token });
    } catch (error) {
      console.log("Login error:", error);
      return res.status(500).json({ message: "Something went wrong" });
    }
  },
  profileCreated: async (req, res) => {
    try {
      const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        email: Joi.string().required(),
        phoneNumber: Joi.string().required(),
        countryCode: Joi.string().required(),
      });
      const payload = await helper.validationJoi(schema, req.body);

      const { firstName, lastName, email, phoneNumber, countryCode } = payload;
      const file = req.files.file;
      const path = await commonHelper.fileUpload(file);
      const user = await Models.userModel.findOne({ where: { email } });
      if (user) {
        await Models.userModel.update(
          {
            firstName,
            lastName,
            phoneNumber,
            countryCode,
            image: path,
          },
          {
            where: { email },
          }
        );
      }
      const users = await Models.userModel.create({
        firstName,
        lastName,
        email,
        phoneNumber,
        countryCode,
        image: path,
      });
      const token = jwt.sign({ id: user.id }, process.env.SECRET_KEY);
      return res
        .status(200)
        .json({
          message: "TOKEN AND PROFILE CREATED SUCCESSFULLY!",
          token,
          users,
        });
    } catch (error) {
      console.log("error");
      return res.status(500).json({ message: "ERROR" });
    }
  },
  editProfile: async (req, res) => {
    try {
      console.log("Checking request...");

      const user = req.user;
      console.log("req.user:", user);

      if (!user || !user.id) {
        console.log("User ID is missing in token!");
        return res
          .status(401)
          .json({ message: "Unauthorized: Missing user ID" });
      }

      const id = user.id;
      console.log("User ID:", id);

      const { firstName, lastName, email, phoneNumber } = req.body;

      const profile = await Models.userModel.findAll({ where: { id: id } });

      if (!profile) {
        return res.status(404).json({ message: "User not found!" });
      }

      await Models.userModel.update(
        { firstName, lastName, email, phoneNumber },
        { where: { id } }
      );

      return res.status(200).json({ message: "Successfully updated data!" });
    } catch (error) {
      console.error("Error in editProfile:", error);
      return res.status(500).json({ message: "Internal Server Error", error });
    }
  },
  notification: async (req, res) => {
    try {
      const schema = Joi.object({
        senderId: Joi.string().required(),
        receiverId: Joi.string().required(),
        title: Joi.string().required(),
        message: Joi.string().required(),
        isnotification: Joi.number().valid(0, 1).required(),
      });
      const payload = await helper.validationJoi(schema, req.body);
      const user = await Models.notificationModel.create({
        senderId: payload.senderId,
        receiverId: payload.receiverId,
        title: payload.title,
        message: payload.message,
        isnotification: payload.isnotification,
      });
      return res.status(200).json({ message: "NOTIFICATION CREATED!", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  getNotification: async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await Models.notificationModel.findAll({
        where: { receiverId: userId },
      });
      if (!user) {
        return res.status(404).json({ message: "no result found" });
      }
      return res
        .status(200)
        .json({ message: "NOTIFICATION GET SUCCESSFULLY", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR!" });
    }
  },
  clearnotification: async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await Models.notificationModel.destroy({
        where: { receiverId: userId },
      });
      return res.status(200).json({ message: "notification clear", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  contactUs: async (req, res) => {
    try {
      const schema = Joi.object({
        email: Joi.string()
          .required()
          .email({ tlds: { allow: ["com", "net", "org", "in", "us"] } }),
        phoneNumber: Joi.string().required(),
        message: Joi.string().required(),
      });
      const payload = await helper.validationJoi(schema, req.body);
      const user = await Models.contactUsModel.create({
        email: payload.email,
        phoneNumber: payload.phoneNumber,
        message: payload.message,
      });
      return res.status(200).json({ message: "contact data enter", user });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "ERROR" });
    }
  },
  deleteAccount: async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await Models.userModel.destroy({ where: { id: userId } });
      return res
        .status(200)
        .json({ message: "data and account deleted", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  getfaq: async (req, res) => {
    try {
      const id = req.body;
      const user = await Models.faqModel.findOne({ where: { id: id } });
      return res.status(200).json({ message: "data get!", user });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
  router: async (req, res) => {
    try {
      const userId = req.user.id;
      const schema = Joi.object({
        longitudeFrom: Joi.string().required(),
        latitudeFrom: Joi.string().required(),
        Amount: Joi.number().required(),
        currentAmount: Joi.number().required(),
        summary: Joi.string().required(),
        longitudeTo: Joi.string().required(),
        latitudeTo: Joi.string().required(),
        orderKey: Joi.number().required()
      });
      const payload = await helper.validationJoi(schema, req.body);
      const {
        longitudeFrom,
        latitudeFrom,
        Amount,
        currentAmount,
        summary,
        assigntask,
        longitudeTo,
        latitudeTo,
        orderKey,
      } = payload;
      const user = await Models.routerdetailModel.findAll({ where: { userId:userId } });
      if (!user) {
        return res.status(404).json({ message: "USER NOT FOUND!" });
      }
      const router = await Models.routerdetailModel.create({
        userId,
        longitudeFrom,
        latitudeFrom,
        assigntask,
        Amount,
        currentAmount,
        summary,
        longitudeTo,
        latitudeTo,
        orderKey
      });
      return res.status(200).json({ message: "ROUTER CREATED!!", router });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR!", error });
    }
  },
  report: async (req, res) => {
    try {
      const{dateTo,dateFrom}=req.body;
      const user=await Models.routerdetailModel.findAll({where:{date:{[Op.gte]: dateFrom,[Op.lte]:dateTo}}})
        return res.status(200).json({message:"successfully!",user})
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "ERROR" });
    }
  },
};
