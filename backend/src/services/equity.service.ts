import prisma from '../client.ts';
import ApiError from '../utils/ApiError.ts';

export const getGrantsByUserId = async (userId: string) => {
  return prisma.grant.findMany({
    where: {
      userId,
      isDeleted: false,
    },
    orderBy: {
      issueDate: 'desc',
    },
  });
};

export const getGrantById = async (id: string, userId: string) => {
  const grant = await prisma.grant.findFirst({
    where: {
      id,
      userId,
      isDeleted: false,
    },
    include: {
      exercises: {
        where: {
          isDeleted: false,
        },
      },
    },
  });

  if (!grant) {
    throw new ApiError(404, 'Grant not found');
  }

  return grant;
};

export const getExercisesByUserId = async (userId: string) => {
  return prisma.exercise.findMany({
    where: {
      userId,
      isDeleted: false,
    },
    include: {
      grant: true,
    },
    orderBy: {
      date: 'desc',
    },
  });
};

export const exerciseGrant = async (userId: string, grantId: string, quantity: number) => {
  return prisma.$transaction(async (tx) => {
    const grant = await tx.grant.findFirst({
      where: {
        id: grantId,
        userId,
        isDeleted: false,
      },
    });

    if (!grant) {
      throw new ApiError(404, 'Grant not found');
    }

    if (quantity > grant.remaining) {
      throw new ApiError(400, `Cannot exceed ${grant.remaining} available shares`);
    }

    const currentFmv = 2.75;
    const totalCost = quantity * grant.pricePerShare;
    const estimatedGain = (quantity * currentFmv) - totalCost;
    const taxLiability = estimatedGain * 0.3;

    const updatedGrant = await tx.grant.update({
      where: { id: grantId },
      data: {
        exercised: { increment: quantity },
        remaining: { decrement: quantity },
        status: grant.remaining - quantity <= 0 ? 'Exercised' : grant.status,
      },
    });

    const exercise = await tx.exercise.create({
      data: {
        userId,
        grantId,
        date: new Date(),
        quantity,
        estimatedGain,
        taxLiability,
        totalCost,
      },
    });

    return { exercise, grant: updatedGrant };
  });
};
