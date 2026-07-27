const Vehicle = require('../models/Vehicle');

const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({});
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createVehicle = async (req, res) => {
  try {
    const { name, type, model, year, pricePerDay, features } = req.body;
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(file => `/uploads/${file.filename}`);
    }

    const parsedFeatures = features ? (typeof features === 'string' ? JSON.parse(features) : features) : [];

    const vehicle = new Vehicle({
      name,
      type,
      model,
      year,
      pricePerDay,
      features: parsedFeatures,
      images
    });

    const createdVehicle = await vehicle.save();
    
    // Notify clients about new vehicle
    req.io.emit('vehicleAdded', createdVehicle);

    res.status(201).json(createdVehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateVehicle = async (req, res) => {
  try {
    const { name, type, model, year, pricePerDay, features, isAvailable } = req.body;

    const vehicle = await Vehicle.findById(req.params.id);
    if (vehicle) {
      vehicle.name = name || vehicle.name;
      vehicle.type = type || vehicle.type;
      vehicle.model = model || vehicle.model;
      vehicle.year = year || vehicle.year;
      vehicle.pricePerDay = pricePerDay || vehicle.pricePerDay;
      vehicle.isAvailable = isAvailable !== undefined ? isAvailable : vehicle.isAvailable;
      
      if (features) {
         vehicle.features = typeof features === 'string' ? JSON.parse(features) : features;
      }

      if (req.files && req.files.length > 0) {
        const newImages = req.files.map(file => `/uploads/${file.filename}`);
        vehicle.images = [...vehicle.images, ...newImages];
      }

      const updatedVehicle = await vehicle.save();
      
      req.io.emit('vehicleUpdated', updatedVehicle);

      res.json(updatedVehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (vehicle) {
      await Vehicle.deleteOne({ _id: vehicle._id });
      req.io.emit('vehicleDeleted', req.params.id);
      res.json({ message: 'Vehicle removed' });
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle };
