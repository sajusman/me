export type PropDoc = {
  prop: string;
  type: string;
  defaultVal: string;
  notes: string;
};

export type ComponentCategory = "Actions" | "Display" | "Navigation" | "Overlays" | "Feedback";

export type ComponentEntry = {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  primitive: string;
  sourceFile: string;
  importPath: string;
  usageCode: string;
  props: PropDoc[];
};

export const FOUNDATION_NAV = [
  { href: "/design-system", label: "Overview", badge: "Intro" },
  { href: "/design-system/tokens", label: "Semantic Tokens", badge: "OKLCH" },
] as const;

export const COMPONENT_REGISTRY: ComponentEntry[] = [
  {
    slug: "button",
    name: "Button",
    category: "Actions",
    summary:
      "Primary interactive action trigger built on Base UI Button with CVA variants, consistent sizing, and polymorphic Link support via render.",
    primitive: "@base-ui/react/button",
    sourceFile: "components/ui/button.tsx",
    importPath: "@/components/ui/button",
    usageCode: `import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Actions() {
  return (
    <div className="flex items-center gap-2">
      <Button>
        Ship feature
        <ArrowRight data-icon="inline-end" />
      </Button>
      <Button variant="outline" nativeButton={false} render={<Link href="/blog" />}>
        Read writing
      </Button>
    </div>
  );
}`,
    props: [
      {
        prop: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        defaultVal: '"default"',
        notes: "Visual intent mapped through CVA and semantic CSS tokens.",
      },
      {
        prop: "size",
        type: '"xs" | "sm" | "default" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-lg"',
        defaultVal: '"default"',
        notes: "Controls height, padding, typography, and nested SVG sizing.",
      },
      {
        prop: "disabled",
        type: "boolean",
        defaultVal: "false",
        notes: "Disables interaction and applies uniform 50% opacity.",
      },
      {
        prop: "render",
        type: "React.ReactElement",
        defaultVal: "undefined",
        notes: "Base UI polymorphic slot for rendering a Next.js <Link> or <a> (pair with nativeButton={false}).",
      },
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Display",
    summary:
      "Compact semantic label for statuses, tags, counts, and metadata chips, supporting polymorphic link rendering via Base UI useRender.",
    primitive: "@base-ui/react/use-render",
    sourceFile: "components/ui/badge.tsx",
    importPath: "@/components/ui/badge",
    usageCode: `import { Badge } from "@/components/ui/badge";

export function StatusBadges() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Deprecated</Badge>
    </div>
  );
}`,
    props: [
      {
        prop: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        defaultVal: '"default"',
        notes: "Selects background, border, and foreground token pairing.",
      },
      {
        prop: "render",
        type: "React.ReactElement",
        defaultVal: "undefined",
        notes: "Renders the badge as a link or custom element while keeping styles.",
      },
    ],
  },
  {
    slug: "card",
    name: "Card",
    category: "Display",
    summary:
      "Composable surface container with container-query headers, hairline ring elevation, and internal spacing driven by a single --card-spacing token.",
    primitive: "Native HTML + CSS tokens",
    sourceFile: "components/ui/card.tsx",
    importPath: "@/components/ui/card",
    usageCode: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TokenCard() {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Semantic Surface</CardTitle>
        <CardDescription>Zero raw hex values in feature code.</CardDescription>
      </CardHeader>
      <CardContent>Elevated with ring-1 and --card tokens.</CardContent>
      <CardFooter className="justify-between">
        <span className="font-mono text-xs">size="sm"</span>
        <Badge variant="secondary">Active</Badge>
      </CardFooter>
    </Card>
  );
}`,
    props: [
      {
        prop: "size",
        type: '"default" | "sm"',
        defaultVal: '"default"',
        notes: "Switches internal --card-spacing and title scale via data-size.",
      },
      {
        prop: "CardAction",
        type: "Compound subcomponent",
        defaultVal: "Optional",
        notes: "Places a right-aligned action slot inside CardHeader's grid.",
      },
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Display",
    summary:
      "User identity thumbnail with automatic initials fallback, status indicator badge, and stacked AvatarGroup composition.",
    primitive: "@base-ui/react/avatar",
    sourceFile: "components/ui/avatar.tsx",
    importPath: "@/components/ui/avatar",
    usageCode: `import {
  Avatar,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";

export function TeamAvatars() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>US</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <AvatarGroup>
        <Avatar size="sm"><AvatarFallback>US</AvatarFallback></Avatar>
        <Avatar size="sm"><AvatarFallback>DS</AvatarFallback></Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}`,
    props: [
      {
        prop: "size",
        type: '"sm" | "default" | "lg"',
        defaultVal: '"default"',
        notes: "Scales avatar dimensions, fallback text, and AvatarBadge cleanly.",
      },
      {
        prop: "AvatarGroup",
        type: "Compound wrapper",
        defaultVal: "Optional",
        notes: "Overlaps sibling avatars with automatic background ring cutouts.",
      },
    ],
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "Navigation",
    summary:
      "Accessible tabbed views supporting pill and editorial underline variants, keyboard arrow navigation, and horizontal or vertical orientation.",
    primitive: "@base-ui/react/tabs",
    sourceFile: "components/ui/tabs.tsx",
    importPath: "@/components/ui/tabs",
    usageCode: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function CodeTabs() {
  return (
    <Tabs defaultValue="preview">
      <TabsList variant="line">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">Interactive canvas</TabsContent>
      <TabsContent value="tokens">Semantic CSS variables</TabsContent>
    </Tabs>
  );
}`,
    props: [
      {
        prop: "orientation",
        type: '"horizontal" | "vertical"',
        defaultVal: '"horizontal"',
        notes: "Adjusts flex layout and active indicator placement automatically.",
      },
      {
        prop: "TabsList.variant",
        type: '"default" | "line"',
        defaultVal: '"default"',
        notes: "Switches between muted pill container and bottom hairline underline.",
      },
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "Navigation",
    summary:
      "Expandable disclosure list with smooth height transitions driven by Base UI's --accordion-panel-height CSS variable.",
    primitive: "@base-ui/react/accordion",
    sourceFile: "components/ui/accordion.tsx",
    importPath: "@/components/ui/accordion",
    usageCode: `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function ArchitectureFaq() {
  return (
    <Accordion defaultValue={["tokens"]}>
      <AccordionItem value="tokens">
        <AccordionTrigger>Why semantic OKLCH tokens?</AccordionTrigger>
        <AccordionContent>
          Swapping a brand color updates every component from one variable.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
    props: [
      {
        prop: "defaultValue",
        type: "string[]",
        defaultVal: "[]",
        notes: "Initial open item values for uncontrolled accordion usage.",
      },
      {
        prop: "multiple",
        type: "boolean",
        defaultVal: "false",
        notes: "Allows multiple accordion panels to stay open simultaneously.",
      },
    ],
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    summary:
      "Portal-rendered hover and focus hint positioned by Base UI Positioner with collision-aware placement and animated entry.",
    primitive: "@base-ui/react/tooltip",
    sourceFile: "components/ui/tooltip.tsx",
    importPath: "@/components/ui/tooltip",
    usageCode: `import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

export function HintButton() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="sm" />}>
          Hover for hint
        </TooltipTrigger>
        <TooltipContent side="top">
          Positioned via Base UI Portal
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
    props: [
      {
        prop: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultVal: '"top"',
        notes: "Preferred anchor edge around the trigger element.",
      },
      {
        prop: "sideOffset",
        type: "number",
        defaultVal: "4",
        notes: "Pixel gap between trigger and floating tooltip popup.",
      },
    ],
  },
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    category: "Overlays",
    summary:
      "Focus-trapped modal confirmation dialog for destructive or irreversible user actions, styled with shared buttonVariants.",
    primitive: "@base-ui/react/alert-dialog",
    sourceFile: "components/ui/alert-dialog.tsx",
    importPath: "@/components/ui/alert-dialog",
    usageCode: `import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

export function DeletePrompt() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        Delete comment
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this comment?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the comment from the thread permanently.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Confirm</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,
    props: [
      {
        prop: "open / onOpenChange",
        type: "boolean / (open: boolean) => void",
        defaultVal: "Uncontrolled",
        notes: "Optional controlled visibility state for async confirmation flows.",
      },
      {
        prop: "AlertDialogTrigger.render",
        type: "React.ReactElement",
        defaultVal: "Required for custom trigger",
        notes: "Composes our <Button> primitive directly as the modal trigger.",
      },
    ],
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    category: "Overlays",
    summary:
      "Keyboard-navigable action menu supporting item groups, checkboxes, radio options, keyboard shortcuts, and destructive items.",
    primitive: "@base-ui/react/menu",
    sourceFile: "components/ui/dropdown-menu.tsx",
    importPath: "@/components/ui/dropdown-menu",
    usageCode: `import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

export function QuickMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Workspace</DropdownMenuLabel>
        <DropdownMenuItem>
          Copy token CSS <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Reset theme</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    props: [
      {
        prop: "DropdownMenuItem.variant",
        type: '"default" | "destructive"',
        defaultVal: '"default"',
        notes: "Applies destructive foreground and hover tint for dangerous actions.",
      },
      {
        prop: "DropdownMenuContent.align",
        type: '"start" | "center" | "end"',
        defaultVal: '"start"',
        notes: "Horizontal alignment relative to the trigger anchor.",
      },
    ],
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "Overlays",
    summary:
      "Slide-over drawer built on Base UI Dialog, used for mobile navigation and secondary inspection panels across all four screen edges.",
    primitive: "@base-ui/react/dialog",
    sourceFile: "components/ui/sheet.tsx",
    importPath: "@/components/ui/sheet",
    usageCode: `import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export function InspectorDrawer() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>
        Open drawer
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Token Inspector</SheetTitle>
          <SheetDescription>Inspect active surface variables.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}`,
    props: [
      {
        prop: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultVal: '"right"',
        notes: "Controls entry edge, border position, and slide transform.",
      },
      {
        prop: "showCloseButton",
        type: "boolean",
        defaultVal: "true",
        notes: "Renders an accessible icon close button in the top-right corner.",
      },
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    summary:
      "Lightweight layout placeholder used as Suspense fallbacks inside Next.js Partial Prerendering shells (such as blog comments).",
    primitive: "Native HTML + Tailwind pulse",
    sourceFile: "components/ui/skeleton.tsx",
    importPath: "@/components/ui/skeleton",
    usageCode: `import { Skeleton } from "@/components/ui/skeleton";

export function CommentRowSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-9 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-36" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  );
}`,
    props: [
      {
        prop: "className",
        type: "string",
        defaultVal: '""',
        notes: "Sets exact dimensions and border radius to match final content and prevent CLS.",
      },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Feedback",
    summary:
      "Non-blocking transient notifications powered by Sonner and themed automatically to match light/dark popover tokens and icons.",
    primitive: "sonner + @teispace/next-themes",
    sourceFile: "components/ui/sonner.tsx",
    importPath: "sonner",
    usageCode: `import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function DeployButton() {
  return (
    <Button
      size="sm"
      onClick={() =>
        toast.success("Cache warmed", {
          description: "Static shell served from the edge.",
        })
      }
    >
      Trigger toast
    </Button>
  );
}`,
    props: [
      {
        prop: "toast.success / info / warning / error",
        type: "(message, options?) => string | number",
        defaultVal: "toast()",
        notes: "Renders matching Lucide status icons wired in components/ui/sonner.tsx.",
      },
      {
        prop: "description",
        type: "React.ReactNode",
        defaultVal: "undefined",
        notes: "Secondary muted detail line underneath the toast title.",
      },
    ],
  },
];

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  "Actions",
  "Display",
  "Navigation",
  "Overlays",
  "Feedback",
];

export function getComponentEntry(slug: string): ComponentEntry | undefined {
  return COMPONENT_REGISTRY.find((entry) => entry.slug === slug);
}

export function getAdjacentComponents(slug: string): {
  prev: ComponentEntry | null;
  next: ComponentEntry | null;
} {
  const index = COMPONENT_REGISTRY.findIndex((entry) => entry.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? COMPONENT_REGISTRY[index - 1] : null,
    next:
      index < COMPONENT_REGISTRY.length - 1
        ? COMPONENT_REGISTRY[index + 1]
        : null,
  };
}
