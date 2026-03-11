import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: {
            value: true,
            message: 'Name is required'
        }
    },
    password: {
        type: String,
        required: {
            value: true,
            message: 'Password is required'
        }
    }
});

const User = mongoose.model('User', userSchema);

export default User;
    