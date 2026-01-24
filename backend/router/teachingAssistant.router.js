const express = require("express");
const {
    handleGetAllTeachingAssistants,
    handleGetTeachingAssistantById,
    handleCreateTeachingAssistant,
    handleUpdateTeachingAssistantById,
    handleDeleteTeachingAssistantById,
} = require("../controllers/teachingAssistant.controller");

const router = express.Router();

router.route("/").get(handleGetAllTeachingAssistants).post(handleCreateTeachingAssistant);

router
    .route("/:id")
    .get(handleGetTeachingAssistantById)
    .patch(handleUpdateTeachingAssistantById)
    .delete(handleDeleteTeachingAssistantById);

module.exports = router;
