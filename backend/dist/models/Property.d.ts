import mongoose, { Document } from 'mongoose';
import { Property as IProperty } from '../types';
export interface PropertyDocument extends Omit<IProperty, '_id'>, Document {
}
export declare const Property: mongoose.Model<PropertyDocument, {}, {}, {}, mongoose.Document<unknown, {}, PropertyDocument, {}, {}> & PropertyDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default Property;
//# sourceMappingURL=Property.d.ts.map