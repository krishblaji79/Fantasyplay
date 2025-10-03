class AuthController {
    constructor(private userService: any) {}

    async createUser(req: any, res: any) {
        try {
            const userData = req.body;
            const newUser = await this.userService.createUser(userData);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async loginUser(req: any, res: any) {
        try {
            const { email, password } = req.body;
            const user = await this.userService.authenticateUser(email, password);
            if (user) {
                res.status(200).json({ message: 'Login successful', user });
            } else {
                res.status(401).json({ message: 'Invalid credentials' });
            }
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export default AuthController;