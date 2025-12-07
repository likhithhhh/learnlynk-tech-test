// api/createInteraction.js

const allowedTypes = ["call", "email", "meeting"];

// Mock DB
const mockDB = {
    students: [{ id: 1, name: "Test Student" }],
    applications: [{ id: 10, student_id: 1 }],
    interactions: []
};

function createInteraction(req, res) {
    const { student_id, application_id, interaction_type, notes } = req.body;

    // 1. Validate required fields
    if (!student_id || !interaction_type || !application_id) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    // 2. Validate type
    if (!allowedTypes.includes(interaction_type)) {
        return res.status(400).json({
            error: "Invalid interaction_type. Allowed: call, email, meeting"
        });
    }

    // 3. Check student exists
    const student = mockDB.students.find(s => s.id === Number(student_id));
    if (!student) {
        return res.status(404).json({ error: "student_id does not exist" });
    }

    // 4. Check application exists
    const application = mockDB.applications.find(
        a => a.id === Number(application_id) && a.student_id === Number(student_id)
    );
    if (!application) {
        return res.status(404).json({
            error: "application_id does not exist or does not belong to this student"
        });
    }

    // 5. Create interaction record
    const newInteraction = {
        id: mockDB.interactions.length + 1,
        application_id,
        interaction_type,
        interaction_date: new Date(),
        notes: notes || ""
    };

    mockDB.interactions.push(newInteraction);

    return res.json({
        message: "Interaction created successfully",
        interaction: newInteraction
    });
}

module.exports = createInteraction;
