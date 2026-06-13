"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const player_1 = require("../models/player");
const router = (0, express_1.Router)();
router.get("/", async (req, res) => {
    const players = await player_1.Player.find().lean();
    res.json(players);
});
router.get("/:id", async (req, res) => {
    try {
        const player = await player_1.Player.findById(req.params.id).lean();
        if (!player) {
            return res.status(404).json({ message: "Player not found" });
        }
        res.json(player);
    }
    catch (error) {
        res.status(400).json({ message: "Invalid player id", error: error instanceof Error ? error.message : String(error) });
    }
});
router.post("/", async (req, res) => {
    try {
        const player = new player_1.Player(req.body);
        await player.save();
        res.status(201).json(player);
    }
    catch (error) {
        res.status(400).json({ message: "Could not create player", error: error instanceof Error ? error.message : String(error) });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const player = await player_1.Player.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        }).lean();
        if (!player) {
            return res.status(404).json({ message: "Player not found" });
        }
        res.json(player);
    }
    catch (error) {
        res.status(400).json({ message: "Could not update player", error: error instanceof Error ? error.message : String(error) });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const player = await player_1.Player.findByIdAndDelete(req.params.id).lean();
        if (!player) {
            return res.status(404).json({ message: "Player not found" });
        }
        res.status(204).send();
    }
    catch (error) {
        res.status(400).json({ message: "Could not delete player", error: error instanceof Error ? error.message : String(error) });
    }
});
exports.default = router;
