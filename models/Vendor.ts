import mongoose, { Document, Schema, Model } from 'mongoose';

export interface IVendor extends Document {
  userId: mongoose.Types.ObjectId;
  storeName: string;
  storeDescription?: string;
  storeLogo?: string;
  businessLicense?: string;
  taxId?: string;
  bankAccount?: {
    accountName?: string;
    accountNumber?: string;
    bankName?: string;
    swiftCode?: string;
  };
  isApproved: boolean;
  rating: number;
  totalSales: number;
  commissionRate: number;
  createdAt: Date;
  updatedAt: Date;
}

const VendorSchema = new Schema<IVendor>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    storeName: {
      type: String,
      required: [true, 'Store name is required'],
      unique: true,
      trim: true,
    },
    storeDescription: {
      type: String,
      trim: true,
    },
    storeLogo: {
      type: String,
    },
    businessLicense: {
      type: String,
    },
    taxId: {
      type: String,
    },
    bankAccount: {
      accountName: String,
      accountNumber: String,
      bankName: String,
      swiftCode: String,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalSales: {
      type: Number,
      default: 0,
    },
    commissionRate: {
      type: Number,
      default: 10, // 10% commission
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
  }
);

const Vendor: Model<IVendor> =
  mongoose.models.Vendor || mongoose.model<IVendor>('Vendor', VendorSchema);

export default Vendor;
