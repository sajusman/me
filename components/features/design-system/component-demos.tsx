"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  Info,
  Layers,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ButtonWorkbench } from "@/components/features/design-system/button-workbench";

function DemoStage({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card/80">
      <div className="flex items-center justify-between border-b border-border/70 bg-muted/30 px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        {note && (
          <span className="font-mono text-[10px] text-muted-foreground">
            {note}
          </span>
        )}
      </div>
      <div className="bg-dot-surface flex min-h-44 flex-wrap items-center justify-center gap-4 p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
}

function BadgeDemo() {
  return (
    <DemoStage title="All Badge Variants" note="6 semantic variants">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="link">Link style</Badge>
    </DemoStage>
  );
}

function CardDemo() {
  return (
    <DemoStage title="Default vs Compact Surface" note="size='default' | 'sm'">
      <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>
              Standard spacing driven by --card-spacing.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">Default</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Used for primary feature panels and project previews.
          </CardContent>
          <CardFooter className="justify-between text-xs text-muted-foreground">
            <span className="font-mono">ring-1</span>
            <Button size="xs" variant="outline">
              Inspect
            </Button>
          </CardFooter>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardTitle>Compact Card</CardTitle>
            <CardDescription>
              Tighter spacing via data-size=&quot;sm&quot;.
            </CardDescription>
            <CardAction>
              <Badge variant="outline">Dense</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Fits sidebars, inspector rails, and metric callouts cleanly.
          </CardContent>
          <CardFooter className="justify-between text-xs text-muted-foreground">
            <span className="font-mono">size=&quot;sm&quot;</span>
            <Button size="xs" variant="ghost">
              Details
            </Button>
          </CardFooter>
        </Card>
      </div>
    </DemoStage>
  );
}

function AvatarDemo() {
  return (
    <DemoStage title="Sizes, Status Badge & Group" note="sm · default · lg">
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>US</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar size="default">
            <AvatarFallback>US</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>US</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </div>

        <AvatarGroup>
          <Avatar>
            <AvatarFallback>US</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>UI</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </div>
    </DemoStage>
  );
}

function TabsDemo() {
  return (
    <DemoStage title="Pill & Underline Variants" note="variant='default' | 'line'">
      <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-border/80 bg-card p-4">
          <Tabs defaultValue="tokens">
            <TabsList>
              <TabsTrigger value="tokens">Tokens</TabsTrigger>
              <TabsTrigger value="states">States</TabsTrigger>
              <TabsTrigger value="a11y">A11y</TabsTrigger>
            </TabsList>
            <TabsContent value="tokens" className="pt-2 text-xs text-muted-foreground">
              Semantic OKLCH variables drive surface and action contrast.
            </TabsContent>
            <TabsContent value="states" className="pt-2 text-xs text-muted-foreground">
              Hover, focus, and disabled styles stay uniform across components.
            </TabsContent>
            <TabsContent value="a11y" className="pt-2 text-xs text-muted-foreground">
              Full keyboard arrow navigation provided by Base UI Tabs.
            </TabsContent>
          </Tabs>
        </div>

        <div className="rounded-xl border border-border/80 bg-card p-4">
          <Tabs defaultValue="overview">
            <TabsList variant="line">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="props">Props</TabsTrigger>
              <TabsTrigger value="source">Source</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-2 text-xs text-muted-foreground">
              Underline variant fits editorial headers and dense inspectors.
            </TabsContent>
            <TabsContent value="props" className="pt-2 text-xs text-muted-foreground">
              Active bar animates cleanly via CSS pseudo-element opacity.
            </TabsContent>
            <TabsContent value="source" className="pt-2 text-xs text-muted-foreground">
              Supports horizontal and vertical orientation out of the box.
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DemoStage>
  );
}

function AccordionDemo() {
  return (
    <DemoStage title="Interactive Disclosure" note="Animated height token">
      <div className="w-full max-w-xl rounded-xl border border-border/80 bg-card px-5 py-2">
        <Accordion defaultValue={["wrapper"]}>
          <AccordionItem value="wrapper">
            <AccordionTrigger>
              Why wrap @base-ui/react behind components/ui/*?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Feature code only imports your small public API. Upgrading or
              swapping the underlying primitive touches one folder instead of
              the entire app.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cache">
            <AccordionTrigger>
              How does this stay fast without hosting Storybook?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Every route under /design-system uses Next.js 16 Cache Components
              and server-side Shiki highlighting, so it prerenders into a static
              shell at build time.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </DemoStage>
  );
}

function TooltipDemo() {
  return (
    <DemoStage title="Placement Directions" note="Hover or focus each button">
      <TooltipProvider>
        <div className="flex flex-wrap items-center gap-3">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger
                render={
                  <Button variant="outline" size="sm" className="capitalize">
                    {side}
                  </Button>
                }
              />
              <TooltipContent side={side}>
                Anchored on side=&quot;{side}&quot;
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </DemoStage>
  );
}

function AlertDialogDemo() {
  return (
    <DemoStage title="Confirmation Flow" note="Focus-trapped modal">
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button variant="destructive" size="sm">
              <Trash2 className="size-3.5" />
              Delete comment
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this comment?</AlertDialogTitle>
            <AlertDialogDescription>
              This action permanently removes the comment and any replies
              attached to it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => toast.success("Confirmed destructive action")}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DemoStage>
  );
}

function DropdownMenuDemo() {
  const [showGrid, setShowGrid] = useState(true);
  const [density, setDensity] = useState("comfortable");

  return (
    <DemoStage title="Interactive Menu" note="Items · Checkbox · Radio">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" size="sm">
              <Layers className="size-3.5" />
              Canvas options
              <ChevronDown className="size-3.5" />
            </Button>
          }
        />
        <DropdownMenuContent align="center" className="w-52">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Stage</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={showGrid}
              onCheckedChange={setShowGrid}
            >
              Show dot grid
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Density</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
              <DropdownMenuRadioItem value="compact">
                Compact
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="comfortable">
                Comfortable
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => toast("Copied CSS tokens")}
          >
            Copy CSS tokens
            <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => {
              setShowGrid(true);
              setDensity("comfortable");
              toast("Reset stage defaults");
            }}
          >
            Reset defaults
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DemoStage>
  );
}

function SheetDemo() {
  return (
    <DemoStage title="Slide-Over Drawer" note="side='left' | 'right' | 'bottom'">
      <div className="flex flex-wrap items-center gap-2.5">
        {(["right", "left", "bottom"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger
              render={
                <Button variant="outline" size="sm" className="capitalize">
                  Open {side}
                </Button>
              }
            />
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle className="capitalize">{side} Sheet</SheetTitle>
                <SheetDescription>
                  Built on @base-ui/react/dialog with backdrop blur and smooth
                  edge slide transitions.
                </SheetDescription>
              </SheetHeader>
              <div className="px-4 text-xs leading-relaxed text-muted-foreground">
                Used for mobile navigation and secondary inspection panels
                without pushing the main layout.
              </div>
              <SheetFooter>
                <SheetClose render={<Button size="sm">Done</Button>} />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    </DemoStage>
  );
}

function SkeletonDemo() {
  return (
    <DemoStage title="Suspense Fallback Skeletons" note="Zero layout shift">
      <div className="w-full max-w-md space-y-4 rounded-xl border border-border/80 bg-card p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </div>
    </DemoStage>
  );
}

function ToastDemo() {
  return (
    <DemoStage title="Sonner Toast Triggers" note="Matches active light/dark theme">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.success("Static shell cached", {
              description: "Served from the edge with use cache.",
            })
          }
        >
          <CheckCircle2 className="size-3.5" />
          Success
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.info("New views synced", {
              description: "Revalidated tag post-views in background.",
            })
          }
        >
          <Info className="size-3.5" />
          Info
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.warning("Rate limit approaching", {
              description: "Wait a moment before posting again.",
            })
          }
        >
          <AlertTriangle className="size-3.5" />
          Warning
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            toast("Neutral notification", {
              description: "Inherits --popover and --border tokens.",
              action: {
                label: "Undo",
                onClick: () => toast.success("Reverted"),
              },
            })
          }
        >
          <Bell className="size-3.5" />
          With Action
        </Button>
      </div>
    </DemoStage>
  );
}

export function ComponentLiveDemo({ slug }: { slug: string }) {
  switch (slug) {
    case "button":
      return <ButtonWorkbench />;
    case "badge":
      return <BadgeDemo />;
    case "card":
      return <CardDemo />;
    case "avatar":
      return <AvatarDemo />;
    case "tabs":
      return <TabsDemo />;
    case "accordion":
      return <AccordionDemo />;
    case "tooltip":
      return <TooltipDemo />;
    case "alert-dialog":
      return <AlertDialogDemo />;
    case "dropdown-menu":
      return <DropdownMenuDemo />;
    case "sheet":
      return <SheetDemo />;
    case "skeleton":
      return <SkeletonDemo />;
    case "toast":
      return <ToastDemo />;
    default:
      return null;
  }
}
