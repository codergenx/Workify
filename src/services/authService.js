const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma');

const registerUser = async (data) => {
  const { email, password, name, phone, role } = data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('Email already in use');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      phone,
      role: role || 'CUSTOMER',
    },
  });

  return user;
};

const loginUser = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  if (user.isBlocked) {
    throw new Error('Account is blocked');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return { user, token };
};

const deleteUserAccount = async (idInput) => {
  const userId = parseInt(idInput);
  if (isNaN(userId)) throw new Error('Invalid User ID provided to system');

  return await prisma.$transaction(async (tx) => {
    // 1. Gather all bookings to ensure we hit all linked reviews
    const userBookings = await tx.booking.findMany({
      where: {
        OR: [{ customerId: userId }, { workerId: userId }]
      },
      select: { id: true }
    });
    const bookingIds = userBookings.map(b => b.id);

    // 2. Delete all related Reviews first (they depend on Bookings and Users)
    await tx.review.deleteMany({
      where: {
        OR: [
          { bookingId: { in: bookingIds } },
          { customerId: userId },
          { workerId: userId }
        ]
      }
    });

    // 3. Delete all related Bookings
    await tx.booking.deleteMany({
      where: {
        OR: [{ customerId: userId }, { workerId: userId }]
      }
    });

    // 4. Delete professional profile if it exists
    await tx.workerProfile.deleteMany({
      where: { userId }
    });

    // 5. Finalize by deleting the user account
    return await tx.user.delete({
      where: { id: userId }
    });
  });
};

module.exports = { registerUser, loginUser, deleteUserAccount };
