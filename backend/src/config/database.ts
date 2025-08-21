import mongoose from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
  try {
    mongoose.set('strictQuery', false);

    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bhuexpert_properties';
    await mongoose.connect(uri);

    console.log('MongoDB connected successfully');

    // Handle connection events
    mongoose.connection.on('error', (error) => {
      console.error('MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  } catch (error) {
    console.error('Error closing MongoDB connection:', error);
  }
};

export default mongoose;
