const Track = require("../models/Track.js")

async function createTrack(req, res) {
  try {
    const newTrack = await Track.create(req.body)
    if (newTrack) {
      res.status(200).json(newTrack)
    } else {
      res.sendStatus(204)
    }
  } catch (error) {
    console.log("Error creating track:", error)
    res.status(500).json({ error: error.message })
  }
}

async function indexTrack(req, res) {
  try {
    const tracks = await Track.find()
    if (tracks.length > 0) {
      res.status(200).json(tracks)
    } else {
      res.sendStatus(204)
    }
  } catch (error) {
    console.log("Error fetching tracks:", error)
    res.status(500).json({ error: error.message })
  }
}

async function showTrack(req, res) {
  try {
    const track = await Track.findById(req.params.trackId)
    if (track) {
      res.status(200).json(track)
    } else {
      res.sendStatus(204)
    }
  } catch (error) {
    console.log("Error finding track:", error)
    res.status(500).json({ error: error.message })
  }
}

async function updateTrack(req, res) {
  try {
    const track = await Track.findByIdAndUpdate(
      req.params.trackId,
      req.body,
      { new: true }
    )
    if (track) {
      res.status(200).json(track)
    } else {
      res.sendStatus(204)
    }
  } catch (error) {
    console.log("Error updating track:", error)
    res.status(500).json({ error: error.message })
  }
}

async function deleteTrack(req, res) {
  try {
    const track = await Track.findByIdAndDelete(req.params.trackId)
    if (track) {
      res.status(200).json(track)
    } else {
      res.sendStatus(204)
    }
  } catch (error) {
    console.log("Error deleting track:", error)
    res.status(500).json({ error: error.message })
  }
}

module.exports = {
  createTrack,
  indexTrack,
  showTrack,
  updateTrack,
  deleteTrack
}
