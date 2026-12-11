import { CompensationOthersService, GenerateOthersDto } from '../../services/compensation/compensation-others.service';
export declare class CompensationOthersController {
    private readonly service;
    constructor(service: CompensationOthersService);
    generate(body: GenerateOthersDto, req: any): Promise<{
        success: true;
        data: any;
    }>;
    myAssignments(req: any): Promise<{
        hasAssignments: boolean;
        count: number;
    }>;
    list(req: any, entity?: string, month?: string, status?: string, assignedOnly?: string, assignedId?: string, userId?: string): Promise<any[]>;
    findById(id: string): Promise<any>;
    act(id: string, body: {
        stage: 'reviewer' | 'approver' | 'poster';
        action: 'approve' | 'reject';
    }, req: any): Promise<any>;
    switchAccount(id: string, body: {
        staffId?: string;
        employeeId?: string;
        accountType?: string;
        applyToAll?: boolean | string;
    }, req: any): Promise<any>;
    financeComment(id: string, body: {
        comment?: string;
    }, req: any): Promise<{
        status: number;
        message: string;
    }>;
}
