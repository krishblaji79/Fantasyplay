export class ContestController {
    constructor(private contestService: any) {}

    async createContest(req: any, res: any) {
        try {
            const contestData = req.body;
            const newContest = await this.contestService.createContest(contestData);
            res.status(201).json(newContest);
        } catch (error) {
            res.status(500).json({ message: 'Error creating contest', error });
        }
    }

    async getContestDetails(req: any, res: any) {
        try {
            const contestId = req.params.id;
            const contestDetails = await this.contestService.getContestDetails(contestId);
            if (contestDetails) {
                res.status(200).json(contestDetails);
            } else {
                res.status(404).json({ message: 'Contest not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching contest details', error });
        }
    }
}