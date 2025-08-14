
const Reservation = require('../model/Reservation');

exports.createReservation = async (data) => {
	const reservation = new Reservation(data);
	return reservation.save();
};

exports.getAllReservations = async () => {
	return Reservation.find();
};

exports.getReservationById = async (id) => {
	return Reservation.findById(id);
};

exports.deleteReservation = async (id) => {
	return Reservation.findByIdAndDelete(id);
};
