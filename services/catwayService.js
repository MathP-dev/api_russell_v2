
const Catway = require('../model/Catway');

exports.createCatway = async (data) => {
    const catway = new Catway(data);
    return catway.save();
};

exports.getAllCatways = async () => {
    return Catway.find();
};

exports.getCatwayById = async (id) => {
    return Catway.findById(id);
};

exports.updateCatway = async (id, data) => {
    return Catway.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteCatway = async (id) => {
    return Catway.findByIdAndDelete(id);
};
