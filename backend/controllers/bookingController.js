const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');

const createBooking = async (req, res) => {
  try {
    const { vehicleId, startDate, endDate, totalCost } = req.body;

    if (!vehicleId || !startDate || !endDate || !totalCost) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    if (!vehicle.isAvailable || vehicle.availableCount <= 0) {
      return res.status(400).json({ message: 'Vehicle is not available for booking' });
    }

    vehicle.availableCount = Math.max(0, vehicle.availableCount - 1);
    vehicle.isAvailable = vehicle.availableCount > 0;
    await vehicle.save();

    const booking = new Booking({
      user: req.user._id,
      vehicle: vehicleId,
      startDate,
      endDate,
      totalCost,
      status: 'pending'
    });

    const createdBooking = await booking.save();

    if (req.io) {
      req.io.emit('newBooking', createdBooking);
    }

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('vehicle', 'name model year images');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('user', 'name email phone').populate('vehicle', 'name model year');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      const previousStatus = booking.status;
      booking.status = status;
      const updatedBooking = await booking.save();

      if (['cancelled', 'rejected'].includes(status) && !['cancelled', 'rejected'].includes(previousStatus)) {
        const vehicle = await Vehicle.findById(booking.vehicle);
        if (vehicle) {
          vehicle.availableCount += 1;
          vehicle.isAvailable = true;
          await vehicle.save();
        }
      }

      if (req.io) {
        req.io.to(booking.user.toString()).emit('bookingStatusUpdated', updatedBooking);
      }

      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getBookings, updateBookingStatus };
