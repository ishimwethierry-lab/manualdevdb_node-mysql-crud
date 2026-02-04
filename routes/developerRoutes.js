const express = require("express");
const router = express.Router();
const controller = require("../controllers/developerController");

router.post("/",controller.createDeveloper);
router.get("/",controller.getDevelopers);
router.get("/:id",controller.getDevelopersById);
router.put("/:id",controller.updateDeveloper);
router.delete("/:id",controller.deleteDeveloper);

module.express = router;