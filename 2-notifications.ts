type SuccessNotification = {
  type: "success";
  message: string;
  duration: number;
};

type ErrorNotification = {
  type: "error";
  message: string;
  retry: boolean;
  errorCode: string;
};

type WarningNotification = {
  type: "warning";
  message: string;
};

type Notification =
  | SuccessNotification
  | ErrorNotification
  | WarningNotification;

type NotificationConfig = {
  [K in Notification["type"]]: {
    icon: string;
    color: string;
  };
};

const NOTIFICATION_CONFIG = {
  success: {
    icon: "✅",
    color: "#125c14",
  },
  error: {
    icon: "❌",
    color: "#840b03",
  },
  warning: {
    icon: "⚠️",
    color: "#ffb039",
  },
} as const satisfies NotificationConfig;

function isErrorNotification(n: Notification): n is ErrorNotification {
  return n.type === "error";
}

type NotificationPreview = Pick<Notification, "type" | "message">;

type NotificationWithoutMeta = Omit<ErrorNotification, "errorCode">;

type TrackedNotification = Notification & {
  id: string;
  createdAt: Date;
  readAt?: Date;
};

function exhaustiveCheck(x: never): never {
  throw new Error("Idk this type of notification");
}

function renderNotification(n: Notification): string {
  const config = NOTIFICATION_CONFIG[n.type];

  switch (n.type) {
    case "success":
      return `${config.icon} ${n.message} (duration: ${n.duration}ms, color: ${config.color})`;

    case "error":
      return `${config.icon} ${n.message} (retry: ${n.retry}, code: ${n.errorCode}, color: ${config.color})`;

    case "warning":
      return `${config.icon} ${n.message} (color: ${config.color})`;

    default:
      return exhaustiveCheck(n);
  }
}

function getUnread(
  notifications: TrackedNotification[],
): TrackedNotification[] {
  return notifications.filter(
    (notification) => notification.readAt === undefined,
  );
}

export {}; // потому что Notification конфликтовал с типом API


//тесты

const n: Notification = {
  type: "error",
  message: "Server error",
  retry: true,
  errorCode: "500",
};

if (isErrorNotification(n)) {
  const retryValue: boolean = n.retry;
  const errorCodeValue: string = n.errorCode;
}

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2)
    ? true
    : false;

type Expect<T extends true> = T;

type ConfigColorTest = Expect<
  Equal<typeof NOTIFICATION_CONFIG.success.color, "#125c14">
>;

const notifications: TrackedNotification[] = [
  {
    id: "1324",
    type: "success",
    message: "cool",
    duration: 3000,
    createdAt: new Date(),
  },
  {
    id: "2354324",
    type: "error",
    message: "fail",
    retry: true,
    errorCode: "403",
    createdAt: new Date(),
    readAt: new Date(),
  },
  {
    id: "452345",
    type: "warning",
    message: "wyd",
    createdAt: new Date(),
  },
];

const unread = getUnread(notifications);

if (unread.length !== 2) {
  throw new Error("getUnread works incorrectly");
}

if (unread.some((notification) => notification.readAt !== undefined)) {
  throw new Error("getUnread returned read notifications");
}