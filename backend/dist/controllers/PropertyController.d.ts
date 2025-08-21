import { Request, Response } from 'express';
export declare class PropertyController {
    private googleMapsService;
    constructor();
    searchProperties(req: Request, res: Response): Promise<void>;
    getNearbyAmenities(req: Request, res: Response): Promise<void>;
}
export default PropertyController;
//# sourceMappingURL=PropertyController.d.ts.map